import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms of Service",
    description:
        "Read the Terms of Service for ATS Radar AI-powered CV optimization platform. Understand your rights and responsibilities.",
};

export default function TermsOfServicePage() {
    const lastUpdated = "December 26, 2024";
    const companyName = "ATS Radar";
    const contactEmail = "legal@ATS Radar.app";

    return (
        <article className="prose prose-invert prose-lg max-w-none">
            <h1 className="text-4xl font-bold mb-4 gradient-text">Terms of Service</h1>
            <p className="text-muted-foreground mb-8">
                Last Updated: {lastUpdated}
            </p>

            <section className="mb-12">
                <h2>1. Agreement to Terms</h2>
                <p>
                    By accessing or using {companyName} (the "Service"), you agree to be bound by
                    these Terms of Service ("Terms"). If you disagree with any part of these terms,
                    you may not access the Service.
                </p>
                <p>
                    These Terms constitute a legally binding agreement between you and {companyName}.
                    We recommend that you print or save a local copy of these Terms for your records.
                </p>
            </section>

            <section className="mb-12">
                <h2>2. Description of Service</h2>
                <p>
                    {companyName} provides an AI-powered CV optimization and ATS (Applicant Tracking
                    System) analysis platform. Our Service includes:
                </p>
                <ul>
                    <li>Resume/CV parsing and profile extraction using artificial intelligence</li>
                    <li>ATS compatibility scoring and keyword analysis</li>
                    <li>Personalized improvement suggestions for job applications</li>
                    <li>AI-powered career chatbot assistance</li>
                    <li>Application history tracking and management</li>
                </ul>
                <p>
                    The Service is provided on a freemium basis with certain usage limits that may
                    be modified at our discretion.
                </p>
            </section>

            <section className="mb-12">
                <h2>3. User Accounts</h2>

                <h3>3.1 Registration</h3>
                <p>
                    To access certain features of the Service, you must register for an account.
                    You agree to:
                </p>
                <ul>
                    <li>Provide accurate, current, and complete information during registration</li>
                    <li>Maintain and promptly update your account information</li>
                    <li>Maintain the security of your password and account</li>
                    <li>Accept responsibility for all activities under your account</li>
                    <li>Notify us immediately of any unauthorized access or security breach</li>
                </ul>

                <h3>3.2 Account Termination</h3>
                <p>
                    We reserve the right to suspend or terminate your account at any time for:
                </p>
                <ul>
                    <li>Violation of these Terms</li>
                    <li>Fraudulent or abusive activity</li>
                    <li>Extended periods of inactivity (12+ months)</li>
                    <li>Legal or regulatory requirements</li>
                </ul>
            </section>

            <section className="mb-12">
                <h2>4. Acceptable Use Policy</h2>
                <p>You agree NOT to use the Service to:</p>
                <ul>
                    <li>Upload malicious files, viruses, or harmful content</li>
                    <li>Attempt to bypass rate limits or security measures</li>
                    <li>Scrape, crawl, or collect data from the Service without authorization</li>
                    <li>Impersonate others or provide false information</li>
                    <li>Use automated systems (bots) to access the Service excessively</li>
                    <li>Reverse engineer, decompile, or extract the source code of our software</li>
                    <li>Engage in any activity that disrupts or interferes with the Service</li>
                    <li>Use the Service for any illegal or unauthorized purpose</li>
                    <li>Upload content belonging to others without authorization</li>
                </ul>
            </section>

            <section className="mb-12">
                <h2>5. Intellectual Property</h2>

                <h3>5.1 Our Intellectual Property</h3>
                <p>
                    The Service, including its original content (excluding user-provided content),
                    features, and functionality, is owned by {companyName} and protected by
                    international copyright, trademark, and other intellectual property laws.
                </p>

                <h3>5.2 Your Content</h3>
                <p>
                    You retain all rights to the content you upload, including your resume/CV.
                    By uploading content, you grant us a limited, non-exclusive license to:
                </p>
                <ul>
                    <li>Process your content to provide the Service</li>
                    <li>Store your content securely as part of your account</li>
                    <li>Analyze anonymized, aggregated data to improve our algorithms</li>
                </ul>
                <p>
                    This license terminates when you delete your content or close your account.
                </p>
            </section>

            <section className="mb-12 p-6 rounded-xl bg-destructive/5 border border-destructive/20">
                <h2 className="text-destructive">6. Disclaimer of Warranties</h2>
                <p>
                    THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY
                    KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
                </p>
                <ul>
                    <li>Implied warranties of merchantability and fitness for a particular purpose</li>
                    <li>Warranties regarding the accuracy, reliability, or completeness of results</li>
                    <li>Warranties that the Service will be uninterrupted, secure, or error-free</li>
                </ul>
                <p className="font-semibold mt-4">
                    IMPORTANT: {companyName} does NOT guarantee that:
                </p>
                <ul>
                    <li>You will receive a job offer or interview as a result of using our Service</li>
                    <li>Our ATS scores accurately reflect how any specific employer evaluates resumes</li>
                    <li>Our suggestions will improve your chances with any particular employer</li>
                    <li>The AI-generated content is error-free or suitable for all purposes</li>
                </ul>
                <p>
                    Our Service is an assistive tool and should be used in conjunction with your
                    own judgment and potentially other professional career advice.
                </p>
            </section>

            <section className="mb-12 p-6 rounded-xl bg-destructive/5 border border-destructive/20">
                <h2 className="text-destructive">7. Limitation of Liability</h2>
                <p>
                    TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, {companyName.toUpperCase()},
                    ITS AFFILIATES, DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR:
                </p>
                <ul>
                    <li>Any indirect, incidental, special, consequential, or punitive damages</li>
                    <li>Loss of profits, data, use, goodwill, or other intangible losses</li>
                    <li>
                        Damages resulting from your access to or inability to access the Service
                    </li>
                    <li>Damages resulting from any unauthorized access to your account or data</li>
                    <li>
                        Damages arising from job rejections, failed applications, or career outcomes
                    </li>
                </ul>
                <p>
                    IN NO EVENT SHALL OUR TOTAL LIABILITY EXCEED THE AMOUNT YOU PAID US (IF ANY)
                    IN THE 12 MONTHS PRECEDING THE EVENT GIVING RISE TO LIABILITY, OR $100 USD,
                    WHICHEVER IS GREATER.
                </p>
            </section>

            <section className="mb-12">
                <h2>8. Indemnification</h2>
                <p>
                    You agree to defend, indemnify, and hold harmless {companyName} and its
                    affiliates from any claims, damages, losses, or expenses (including reasonable
                    legal fees) arising from:
                </p>
                <ul>
                    <li>Your use of the Service</li>
                    <li>Your violation of these Terms</li>
                    <li>Your violation of any third-party rights</li>
                    <li>Content you upload or submit to the Service</li>
                </ul>
            </section>

            <section className="mb-12">
                <h2>9. Third-Party Services</h2>
                <p>
                    Our Service integrates with third-party services (Google Gemini AI, Firebase,
                    MongoDB, etc.). Your use of these services is subject to their respective terms
                    and privacy policies. We are not responsible for the content, privacy practices,
                    or actions of third parties.
                </p>
            </section>

            <section className="mb-12">
                <h2>10. Service Modifications</h2>
                <p>
                    We reserve the right to modify, suspend, or discontinue the Service (or any
                    part thereof) at any time, with or without notice. We shall not be liable to
                    you or any third party for any modification, suspension, or discontinuation.
                </p>
                <p>
                    Free tier usage limits, features, and quotas may be adjusted at our discretion
                    to ensure fair use and service sustainability.
                </p>
            </section>

            <section className="mb-12">
                <h2>11. Governing Law & Disputes</h2>
                <p>
                    These Terms shall be governed by and construed in accordance with the laws of
                    the jurisdiction in which {companyName} operates, without regard to conflict
                    of law principles.
                </p>
                <p>
                    Any disputes arising from these Terms or your use of the Service shall first
                    be attempted to be resolved through good-faith negotiation. If resolution is
                    not reached within 30 days, either party may pursue legal remedies in the
                    appropriate courts.
                </p>
            </section>

            <section className="mb-12">
                <h2>12. Changes to Terms</h2>
                <p>
                    We reserve the right to modify these Terms at any time. Material changes will
                    be notified via email or prominent notice on the Service at least 30 days
                    before taking effect. Your continued use of the Service after changes become
                    effective constitutes acceptance of the revised Terms.
                </p>
            </section>

            <section className="mb-12">
                <h2>13. Severability</h2>
                <p>
                    If any provision of these Terms is found to be unenforceable or invalid, that
                    provision shall be limited or eliminated to the minimum extent necessary, and
                    the remaining provisions shall remain in full force and effect.
                </p>
            </section>

            <section className="mb-12">
                <h2>14. Entire Agreement</h2>
                <p>
                    These Terms, together with our Privacy Policy and Cookie Policy, constitute
                    the entire agreement between you and {companyName} regarding the Service and
                    supersede all prior agreements and understandings.
                </p>
            </section>

            <section className="mb-12">
                <h2>15. Contact Us</h2>
                <p>
                    For questions about these Terms of Service, please contact us:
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


