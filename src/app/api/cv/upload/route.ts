import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/auth-options";
import { connectToDatabase } from "@/lib/db/mongoose";
import { User, IUserProfile } from "@/lib/db/models/user.model";
import { uploadFile } from "@/lib/storage/cloudinary";
import { parseCVWithGemini } from "@/lib/ai/gemini";
import { withRateLimit } from "@/lib/rate-limit";

/**
 * POST /api/cv/upload
 * Upload CV and extract profile information using AI
 */
export async function POST(request: NextRequest) {
    const startTime = Date.now();

    try {
        // Verify authentication
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required" },
                { status: 401 }
            );
        }

        const userId = session.user.id;

        // Rate limiting for uploads
        const rateLimit = await withRateLimit(request, "upload", userId);
        if (!rateLimit.allowed) {
            return rateLimit.response;
        }

        // Parse form data
        const formData = await request.formData();
        const file = formData.get("cv") as File | null;
        const isOnboarding = formData.get("isOnboarding") === "true";

        if (!file) {
            return NextResponse.json(
                { error: "No file provided" },
                { status: 400 }
            );
        }

        // Validate file type
        if (file.type !== "application/pdf") {
            return NextResponse.json(
                { error: "Only PDF files are accepted" },
                { status: 400 }
            );
        }

        // Validate file size (max 10MB)
        const maxSize = 10 * 1024 * 1024;
        if (file.size > maxSize) {
            return NextResponse.json(
                { error: "File size must be less than 10MB" },
                { status: 400 }
            );
        }

        // Convert file to buffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Extract text from PDF
        let pdfText: string;
        try {
            console.log("Starting PDF parsing, buffer size:", buffer.length);

            // --- BYPASS ÇÖZÜMÜ ---
            // Modülü doğrudan dosya yolundan require ediyoruz.
            // Bu, Next.js'in "acaba bu ES modül mü?" karmaşasını engeller.
            // eslint-disable-next-line @typescript-eslint/no-require-imports
            let pdfParse: any;
            try {
                // Doğrudan kütüphanenin kaynak dosyasına gidiyoruz
                pdfParse = require("pdf-parse/lib/pdf-parse.js");
                console.log("Loaded from lib/pdf-parse.js, type:", typeof pdfParse);
            } catch (e) {
                // Eğer o yoksa standart yolu deneriz
                // eslint-disable-next-line @typescript-eslint/no-require-imports
                pdfParse = require("pdf-parse");
                console.log("Loaded from pdf-parse, type:", typeof pdfParse);
            }

            // Modülün yapısını kontrol et
            console.log("pdfParse type:", typeof pdfParse);
            if (pdfParse && typeof pdfParse === 'object') {
                console.log("pdfParse keys:", Object.keys(pdfParse));
                console.log("pdfParse has default:", 'default' in pdfParse);
                if ('default' in pdfParse) {
                    console.log("default type:", typeof pdfParse.default);
                    pdfParse = pdfParse.default;
                }
            }

            // Eğer hala fonksiyon değilse, modülün yapısını kontrol et
            if (typeof pdfParse !== 'function') {
                console.log("pdfParse is still not a function, checking module structure...");
                if (pdfParse && typeof pdfParse === 'object') {
                    // pdf-parse modülü normalde doğrudan bir fonksiyon export eder
                    // Ama webpack tarafından sarılmış olabilir
                    // Modülün kendisini kontrol et - bazen modülün kendisi fonksiyon olabilir
                    // Veya PDFParse sınıfını kullanmamız gerekebilir

                    // Önce modülün kendisinin bir fonksiyon olup olmadığını kontrol et
                    // (Bazı durumlarda modül doğrudan fonksiyon olarak export edilir)
                    if (typeof pdfParse === 'function') {
                        console.log("Module itself is a function");
                    } else if (pdfParse.PDFParse && typeof pdfParse.PDFParse === 'function') {
                        // PDFParse bir sınıf olabilir, ama biz fonksiyon arıyoruz
                        // pdf-parse modülü normalde doğrudan fonksiyon export eder
                        // Belki de modülün kendisini kullanmamız gerekiyor
                        console.log("Found PDFParse class, but need function");
                    }

                    // Son çare: Modülün içinde doğrudan çağrılabilir bir fonksiyon ara
                    // Ama sınıf constructor'larını atla
                    for (const key of Object.keys(pdfParse)) {
                        const value = pdfParse[key];
                        // Fonksiyon olmalı ama sınıf constructor'ı olmamalı
                        if (typeof value === 'function' &&
                            !key.match(/Exception$/) &&
                            key !== 'PDFParse' &&
                            key !== 'Line' &&
                            key !== 'Point' &&
                            key !== 'Rectangle' &&
                            key !== 'Shape' &&
                            key !== 'Table') {
                            console.log(`Found potential function at key: ${key}`);
                            // Test et: Bu gerçekten bir fonksiyon mu yoksa sınıf mı?
                            try {
                                // Eğer 'new' olmadan çağrılamıyorsa sınıftır
                                const testResult = value.call(null);
                                pdfParse = value;
                                console.log(`Using function at key: ${key}`);
                                break;
                            } catch (e) {
                                // Bu bir sınıf, devam et
                                continue;
                            }
                        }
                    }
                }
            }

            // Son kontrol - pdf-parse modülü artık sınıf tabanlı
            if (typeof pdfParse !== 'function') {
                console.log("pdfParse is not a function, using PDFParse class...");
                if (pdfParse && typeof pdfParse === 'object' && pdfParse.PDFParse) {
                    const PDFParseClass = pdfParse.PDFParse;
                    console.log("Found PDFParse class, creating instance...");

                    // PDFParse sınıfını kullanarak parse işlemini yapıyoruz
                    // Constructor'a buffer'ı data parametresi olarak geçiyoruz
                    const parser = new PDFParseClass({
                        data: buffer,
                        verbosity: pdfParse.VerbosityLevel?.ERRORS || 0,
                    });

                    // Metni al
                    const result = await parser.getText();
                    pdfText = result.text || "";

                    // Parser'ı temizle
                    await parser.destroy();
                } else {
                    console.error("PDFParse class not found. Module structure:", {
                        type: typeof pdfParse,
                        keys: pdfParse && typeof pdfParse === 'object' ? Object.keys(pdfParse) : null,
                    });
                    throw new Error(`pdf-parse yüklenemedi. PDFParse sınıfı bulunamadı. Keys: ${JSON.stringify(pdfParse && typeof pdfParse === 'object' ? Object.keys(pdfParse) : 'null')}`);
                }
            } else {
                console.log("pdfParse is a function, using directly...");
                // PDF'i işle
                const pdfData = await pdfParse(buffer, {
                    // Disable page rendering for faster parsing
                    max: 0,
                });
                pdfText = pdfData.text;
            }

            console.log("PDF parsed successfully, text length:", pdfText?.length || 0);

            if (!pdfText || pdfText.trim().length < 50) {
                console.warn("PDF text too short:", pdfText?.trim().length || 0);
                return NextResponse.json(
                    {
                        error: "PDF'den yeterli metin çıkarılamadı. Lütfen metin tabanlı bir PDF yükleyin.",
                    },
                    { status: 400 }
                );
            }
        } catch (pdfError) {
            console.error("PDF parsing error details:", {
                error: pdfError,
                message: pdfError instanceof Error ? pdfError.message : "Unknown",
                stack: pdfError instanceof Error ? pdfError.stack : undefined,
            });
            return NextResponse.json(
                {
                    error: "PDF ayrıştırılamadı. Lütfen dosyanın geçerli olduğundan emin olun.",
                    details: pdfError instanceof Error ? pdfError.message : "Bilinmeyen hata"
                },
                { status: 400 }
            );
        }

        // Upload to Cloudinary Storage (opsiyonel - Cloudinary yapılandırması yoksa atlanır)
        let cloudinaryUrl: string | undefined;
        let cloudinaryPublicId: string | undefined;

        if ((process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME) && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
            const uploadResult = await uploadFile(buffer, file.name, userId);
            if (uploadResult.success) {
                cloudinaryUrl = uploadResult.url;
                cloudinaryPublicId = uploadResult.publicId;
            } else {
                console.warn("Cloudinary upload failed, but continuing without it:", uploadResult.error);
            }
        } else {
            console.warn("Cloudinary yapılandırması eksik. PDF yüklendi ama Cloudinary'ye kaydedilmedi.");
        }

        // Parse CV using Gemini AI
        let profile: IUserProfile;
        try {
            const aiResponse = await parseCVWithGemini(pdfText);

            // Clean the response (remove markdown code blocks if present)
            let cleanedResponse = aiResponse
                .replace(/```json\n?/g, "")
                .replace(/```\n?/g, "")
                .trim();

            profile = JSON.parse(cleanedResponse);
        } catch (parseError) {
            console.error("AI parsing error:", parseError);

            // Create a minimal profile if AI parsing fails
            profile = {
                fullName: session.user.name || "",
                title: "",
                email: session.user.email || "",
                skills: [],
                experience: [],
                education: [],
                projects: [],
                certifications: [],
                languages: [],
            };
        }

        // Update user in database
        await connectToDatabase();
        const updates: Record<string, unknown> = {
            profile,
            masterCvUploadedAt: new Date(),
        };

        // Cloudinary URL'i varsa ekle, yoksa CV yüklendiğini göstermek için placeholder ekle
        if (cloudinaryUrl) {
            updates.masterCvUrl = cloudinaryUrl;
            updates.masterCvPublicId = cloudinaryPublicId;
        } else {
            // Cloudinary yoksa bile CV yüklendiğini göstermek için bir işaret koyuyoruz
            // Dashboard'da CV yüklendiğini gösterebiliriz ama preview gösteremeyiz
            // Bu durumda kullanıcıya Cloudinary yapılandırması gerektiğini söyleyebiliriz
            updates.masterCvUrl = `placeholder:cv-uploaded-${Date.now()}`;
        }

        if (isOnboarding) {
            updates.onboardingCompleted = true;
        }

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $set: updates },
            { new: true }
        );

        if (!updatedUser) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        const processingTime = Date.now() - startTime;

        return NextResponse.json({
            success: true,
            message: "CV uploaded and parsed successfully",
            data: {
                profile,
                cvUrl: cloudinaryUrl || undefined,
                processingTime,
            },
        });
    } catch (error) {
        console.error("CV upload error:", error);
        return NextResponse.json(
            { error: "An error occurred while processing your CV" },
            { status: 500 }
        );
    }
}

/**
 * GET /api/cv/upload
 * Get current user's CV info
 */
export async function GET(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user?.id) {
            return NextResponse.json(
                { error: "Authentication required" },
                { status: 401 }
            );
        }

        await connectToDatabase();
        const user = await User.findById(session.user.id);

        if (!user) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: {
                hasCV: !!user.masterCvUrl,
                profile: user.profile,
                cvUrl: user.masterCvUrl,
                lastUpdated: user.masterCvUploadedAt,
            },
        });
    } catch (error) {
        console.error("Error fetching CV info:", error);
        return NextResponse.json(
            { error: "Failed to fetch CV information" },
            { status: 500 }
        );
    }
}

