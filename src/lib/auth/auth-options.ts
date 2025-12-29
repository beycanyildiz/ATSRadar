import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User } from "@/lib/db/models/user.model";

/**
 * NextAuth Configuration
 * Supports Email/Password + Google OAuth
 */

export const authOptions: NextAuthOptions = {
    providers: [
        // Google OAuth Provider
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                },
            },
        }),

        // Email/Password Provider
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Email and password are required");
                }

                await connectToDatabase();

                // Find user with password field included
                const user = await User.findOne({ email: credentials.email.toLowerCase() })
                    .select("+password")
                    .lean();

                if (!user) {
                    throw new Error("Invalid email or password");
                }

                if (!user.password) {
                    throw new Error("Please sign in with Google");
                }

                const isPasswordValid = await bcrypt.compare(
                    credentials.password,
                    user.password
                );

                if (!isPasswordValid) {
                    throw new Error("Invalid email or password");
                }

                return {
                    id: user._id.toString(),
                    email: user.email,
                    name: user.name,
                    image: user.image,
                    onboardingCompleted: user.onboardingCompleted,
                };
            },
        }),
    ],

    callbacks: {
        async signIn({ user, account, profile }) {
            if (account?.provider === "google") {
                try {
                    await connectToDatabase();

                    const existingUser = await User.findOne({ email: user.email?.toLowerCase() });

                    if (!existingUser) {
                        // Create new user from Google auth
                        await User.create({
                            email: user.email?.toLowerCase(),
                            name: user.name || profile?.name || "User",
                            image: user.image || undefined,
                            emailVerified: new Date(),
                            providers: {
                                google: {
                                    id: account.providerAccountId,
                                    accessToken: account.access_token,
                                },
                            },
                            onboardingCompleted: false,
                        });
                    } else {
                        // Update existing user with Google info
                        await User.findByIdAndUpdate(existingUser._id, {
                            image: user.image || existingUser.image || undefined,
                            "providers.google": {
                                id: account.providerAccountId,
                                accessToken: account.access_token,
                            },
                        });
                    }
                } catch (error) {
                    console.error("Error in signIn callback:", error);
                    return false;
                }
            }
            return true;
        },

        async jwt({ token, user, account, trigger, session }) {
            if (user) {
                if (account?.provider === "google") {
                    try {
                        await connectToDatabase();
                        const dbUser = await User.findOne({ email: user.email?.toLowerCase() });
                        if (dbUser) {
                            token.id = dbUser._id.toString();
                            token.onboardingCompleted = dbUser.onboardingCompleted;
                        }
                    } catch (error) {
                        console.error("Error fetching user in JWT callback:", error);
                    }
                } else {
                    token.id = user.id;
                    token.onboardingCompleted = user.onboardingCompleted;
                }
            }

            // Handle session update
            if (trigger === "update" && session) {
                token.onboardingCompleted = session.onboardingCompleted;
            }

            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id as string;
                session.user.onboardingCompleted = token.onboardingCompleted as boolean;
            }
            return session;
        },
    },

    pages: {
        signIn: "/auth/login",
        signOut: "/auth/logout",
        error: "/auth/error",
        newUser: "/onboarding",
    },

    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60, // 30 days
    },

    jwt: {
        maxAge: 30 * 24 * 60 * 60, // 30 days
    },

    secret: process.env.NEXTAUTH_SECRET,

    debug: process.env.NODE_ENV === "development",
};

// Extend NextAuth types
declare module "next-auth" {
    interface Session {
        user: {
            id: string;
            email: string;
            name: string;
            image?: string;
            onboardingCompleted: boolean;
        };
    }

    interface User {
        id: string;
        onboardingCompleted: boolean;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        onboardingCompleted: boolean;
    }
}

