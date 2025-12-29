import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Cookie Policy",
    description:
        "Understand how ATS Radar uses cookies and similar technologies. Manage your cookie preferences.",
};

export default function CookiePolicyPage() {
    const lastUpdated = "December 26, 2024";
    const companyName = "ATS Radar";
    const contactEmail = "privacy@ATS Radar.app";

    return (
        <article className="prose prose-invert prose-lg max-w-none">
            <h1 className="text-4xl font-bold mb-4 gradient-text">Cookie Policy</h1>
            <p className="text-muted-foreground mb-8">
                Last Updated: {lastUpdated}
            </p>

            <section className="mb-12">
                <h2>1. What Are Cookies?</h2>
                <p>
                    Cookies are small text files that are placed on your device (computer, tablet,
                    or mobile phone) when you visit a website. They are widely used to make websites
                    work more efficiently and to provide information to the site owners.
                </p>
                <p>
                    This Cookie Policy explains how {companyName} ("we," "our," or "us") uses
                    cookies and similar tracking technologies when you use our Service.
                </p>
            </section>

            <section className="mb-12">
                <h2>2. Types of Cookies We Use</h2>

                <h3>2.1 Essential Cookies (Strictly Necessary)</h3>
                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 mb-4">
                    <p className="text-emerald-400 font-semibold mb-2">Always Active</p>
                    <p>
                        These cookies are necessary for the website to function and cannot be
                        switched off. They are usually set in response to actions you take, such as
                        logging in or filling out forms.
                    </p>
                </div>
                <table className="w-full text-sm">
                    <thead>
                        <tr>
                            <th>Cookie Name</th>
                            <th>Purpose</th>
                            <th>Duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>next-auth.session-token</code></td>
                            <td>Authentication session management</td>
                            <td>30 days</td>
                        </tr>
                        <tr>
                            <td><code>next-auth.csrf-token</code></td>
                            <td>Cross-site request forgery protection</td>
                            <td>Session</td>
                        </tr>
                        <tr>
                            <td><code>next-auth.callback-url</code></td>
                            <td>Redirect URL after authentication</td>
                            <td>Session</td>
                        </tr>
                        <tr>
                            <td><code>cookie-consent</code></td>
                            <td>Stores your cookie preferences</td>
                            <td>1 year</td>
                        </tr>
                    </tbody>
                </table>

                <h3>2.2 Analytics Cookies (Performance)</h3>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 mb-4">
                    <p className="text-blue-400 font-semibold mb-2">Require Consent</p>
                    <p>
                        These cookies help us understand how visitors interact with our website by
                        collecting and reporting information anonymously.
                    </p>
                </div>
                <table className="w-full text-sm">
                    <thead>
                        <tr>
                            <th>Cookie Name</th>
                            <th>Purpose</th>
                            <th>Duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>_ga</code></td>
                            <td>Google Analytics - Distinguishes users</td>
                            <td>2 years</td>
                        </tr>
                        <tr>
                            <td><code>_ga_[ID]</code></td>
                            <td>Google Analytics - Session state</td>
                            <td>2 years</td>
                        </tr>
                    </tbody>
                </table>

                <h3>2.3 Functionality Cookies</h3>
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20 mb-4">
                    <p className="text-purple-400 font-semibold mb-2">Enhance Experience</p>
                    <p>
                        These cookies enable enhanced functionality and personalization, such as
                        remembering your preferences and settings.
                    </p>
                </div>
                <table className="w-full text-sm">
                    <thead>
                        <tr>
                            <th>Cookie Name</th>
                            <th>Purpose</th>
                            <th>Duration</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>theme-preference</code></td>
                            <td>Stores light/dark mode preference</td>
                            <td>1 year</td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <section className="mb-12">
                <h2>3. How We Use Cookies</h2>
                <p>We use cookies for the following purposes:</p>
                <ul>
                    <li>
                        <strong>Authentication:</strong> To recognize you when you sign in and
                        maintain your session securely
                    </li>
                    <li>
                        <strong>Security:</strong> To prevent cross-site request forgery attacks
                        and protect your account
                    </li>
                    <li>
                        <strong>Preferences:</strong> To remember your settings and preferences
                    </li>
                    <li>
                        <strong>Analytics:</strong> To understand how you use our website so we can
                        improve it (only with your consent)
                    </li>
                    <li>
                        <strong>Rate Limiting:</strong> To ensure fair usage and prevent abuse
                    </li>
                </ul>
            </section>

            <section className="mb-12">
                <h2>4. Third-Party Cookies</h2>
                <p>
                    We may use third-party services that set their own cookies. These include:
                </p>
                <ul>
                    <li>
                        <strong>Google Analytics:</strong> For website traffic analysis. See{" "}
                        <a
                            href="https://policies.google.com/privacy"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                        >
                            Google's Privacy Policy
                        </a>
                    </li>
                    <li>
                        <strong>Google OAuth:</strong> If you sign in with Google. See{" "}
                        <a
                            href="https://policies.google.com/privacy"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                        >
                            Google's Privacy Policy
                        </a>
                    </li>
                    <li>
                        <strong>Cloudflare Turnstile:</strong> For bot protection (if enabled)
                    </li>
                </ul>
            </section>

            <section className="mb-12">
                <h2>5. Managing Your Cookie Preferences</h2>
                <p>You have several options for managing cookies:</p>

                <h3>5.1 Cookie Consent Banner</h3>
                <p>
                    When you first visit our website, you'll see a cookie consent banner. You can
                    choose to accept or decline non-essential cookies.
                </p>

                <h3>5.2 Browser Settings</h3>
                <p>
                    Most web browsers allow you to control cookies through their settings. You can:
                </p>
                <ul>
                    <li>Block all cookies</li>
                    <li>Accept only first-party cookies</li>
                    <li>Delete cookies when you close your browser</li>
                    <li>Browse in "private" or "incognito" mode</li>
                </ul>
                <p>
                    Note: Blocking essential cookies may prevent you from using certain features
                    of our Service, including logging in.
                </p>

                <h3>5.3 Opt-Out Links</h3>
                <p>For analytics cookies, you can opt out using:</p>
                <ul>
                    <li>
                        <a
                            href="https://tools.google.com/dlpage/gaoptout"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                        >
                            Google Analytics Opt-out Browser Add-on
                        </a>
                    </li>
                </ul>
            </section>

            <section className="mb-12">
                <h2>6. Local Storage and Similar Technologies</h2>
                <p>
                    In addition to cookies, we may use local storage to store preferences and
                    enhance your experience. Local storage data is stored in your browser and
                    persists until you clear it. We use it for:
                </p>
                <ul>
                    <li>Storing your cookie consent preferences</li>
                    <li>Caching application data for faster loading</li>
                    <li>Storing temporary form data to prevent data loss</li>
                </ul>
            </section>

            <section className="mb-12">
                <h2>7. Updates to This Policy</h2>
                <p>
                    We may update this Cookie Policy from time to time to reflect changes in our
                    practices or for legal, regulatory, or operational reasons. We will notify you
                    of any material changes by updating the "Last Updated" date and, where
                    appropriate, through other means.
                </p>
            </section>

            <section className="mb-12">
                <h2>8. Contact Us</h2>
                <p>
                    If you have questions about our use of cookies, please contact us:
                </p>
                <div className="p-4 rounded-lg bg-muted/50 border mt-4">
                    <p className="mb-2">
                        <strong>Email:</strong>{" "}
                        <a href={`mailto:${contactEmail}`} className="text-primary hover:underline">
                            {contactEmail}
                        </a>
                    </p>
                    <p>
                        <strong>Company:</strong> {companyName}
                    </p>
                </div>
            </section>
        </article>
    );
}


