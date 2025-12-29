import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description:
        "Learn how ATS Radar collects, uses, and protects your personal data. GDPR and KVKK compliant privacy practices.",
};

export default function PrivacyPolicyPage() {
    const lastUpdated = "December 26, 2024";
    const companyName = "ATS Radar";
    const contactEmail = "privacy@ATS Radar.app";

    return (
        <article className="prose prose-invert prose-lg max-w-none">
            <h1 className="text-4xl font-bold mb-4 gradient-text">Privacy Policy</h1>
            <p className="text-muted-foreground mb-8">
                Last Updated: {lastUpdated}
            </p>

            <section className="mb-12">
                <h2>1. Introduction</h2>
                <p>
                    Welcome to {companyName} ("we," "our," or "us"). We are committed to protecting
                    your personal information and your right to privacy. This Privacy Policy explains
                    how we collect, use, disclose, and safeguard your information when you use our
                    AI-powered CV optimization service.
                </p>
                <p>
                    By using {companyName}, you agree to the collection and use of information in
                    accordance with this policy. If you do not agree with our policies and practices,
                    please do not use our services.
                </p>
            </section>

            <section className="mb-12">
                <h2>2. Information We Collect</h2>

                <h3>2.1 Personal Information You Provide</h3>
                <p>We collect information that you voluntarily provide to us, including:</p>
                <ul>
                    <li>
                        <strong>Account Information:</strong> Name, email address, and password when
                        you register for an account
                    </li>
                    <li>
                        <strong>Profile Information:</strong> Target industry, experience level, and
                        dream company preferences during onboarding
                    </li>
                    <li>
                        <strong>Resume/CV Data:</strong> The PDF documents you upload, including all
                        personal and professional information contained within
                    </li>
                    <li>
                        <strong>Job Descriptions:</strong> The job postings you paste for ATS analysis
                    </li>
                    <li>
                        <strong>Communication Data:</strong> Messages you send through our AI chatbot
                    </li>
                </ul>

                <h3>2.2 Automatically Collected Information</h3>
                <p>When you access our service, we automatically collect:</p>
                <ul>
                    <li>IP address and approximate location</li>
                    <li>Browser type and version</li>
                    <li>Device information and operating system</li>
                    <li>Usage data (pages visited, features used, timestamps)</li>
                    <li>Cookies and similar tracking technologies</li>
                </ul>
            </section>

            <section className="mb-12">
                <h2>3. How We Use Your Information</h2>
                <p>We use your personal information for the following purposes:</p>
                <ul>
                    <li>
                        <strong>Service Delivery:</strong> To provide our AI-powered CV analysis,
                        ATS scoring, and personalized improvement suggestions
                    </li>
                    <li>
                        <strong>AI Processing:</strong> To process your resume and job descriptions
                        using Google Gemini AI technology
                    </li>
                    <li>
                        <strong>Account Management:</strong> To create and maintain your account,
                        authenticate users, and provide customer support
                    </li>
                    <li>
                        <strong>Service Improvement:</strong> To analyze usage patterns and improve
                        our algorithms and user experience
                    </li>
                    <li>
                        <strong>Communication:</strong> To send you service-related notices and
                        updates (you may opt out at any time)
                    </li>
                    <li>
                        <strong>Legal Compliance:</strong> To comply with applicable laws, regulations,
                        and legal processes
                    </li>
                </ul>
            </section>

            <section className="mb-12 p-6 rounded-xl bg-primary/5 border border-primary/20">
                <h2 className="text-primary">4. AI Data Processing Disclosure</h2>
                <p>
                    <strong>Important:</strong> We use Google Gemini AI to analyze your CV and
                    provide intelligent suggestions. When you upload your resume:
                </p>
                <ul>
                    <li>
                        Your CV content is sent to Google's Gemini API for natural language processing
                    </li>
                    <li>
                        The AI extracts skills, experience, and qualifications to generate your profile
                    </li>
                    <li>
                        Job descriptions are compared against your profile using AI algorithms
                    </li>
                    <li>
                        <strong>Your data is processed but never sold to third parties</strong>
                    </li>
                    <li>
                        We do not use your personal data to train AI models without explicit consent
                    </li>
                </ul>
                <p>
                    Google processes data in accordance with their{" "}
                    <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                    >
                        Privacy Policy
                    </a>
                    . We recommend reviewing their data practices.
                </p>
            </section>

            <section className="mb-12">
                <h2>5. Data Retention</h2>
                <p>We retain your personal information as follows:</p>
                <ul>
                    <li>
                        <strong>Account Data:</strong> Retained for as long as your account is active
                        or as needed to provide services
                    </li>
                    <li>
                        <strong>CV/Resume Files:</strong> Stored securely in Firebase Storage until
                        you delete them or your account
                    </li>
                    <li>
                        <strong>Scan History:</strong> Retained for 12 months for your reference,
                        then automatically archived
                    </li>
                    <li>
                        <strong>Chat Logs:</strong> Retained for 30 days for service improvement,
                        then deleted
                    </li>
                </ul>
                <p>
                    You may request deletion of your data at any time by contacting us or using
                    the account deletion feature in Settings.
                </p>
            </section>

            <section className="mb-12">
                <h2>6. Data Security</h2>
                <p>
                    We implement industry-standard security measures to protect your information:
                </p>
                <ul>
                    <li>SSL/TLS encryption for all data in transit</li>
                    <li>Encrypted storage for sensitive data at rest</li>
                    <li>Secure authentication with bcrypt password hashing</li>
                    <li>Rate limiting to prevent abuse and unauthorized access</li>
                    <li>Regular security audits and vulnerability assessments</li>
                </ul>
                <p>
                    While we strive to use commercially acceptable means to protect your personal
                    information, no method of transmission over the Internet or electronic storage
                    is 100% secure.
                </p>
            </section>

            <section className="mb-12">
                <h2>7. Your Rights (GDPR/KVKK Compliance)</h2>
                <p>
                    Under the General Data Protection Regulation (GDPR) and Turkish Data Protection
                    Law (KVKK), you have the following rights:
                </p>
                <ul>
                    <li>
                        <strong>Right to Access:</strong> Request a copy of your personal data
                    </li>
                    <li>
                        <strong>Right to Rectification:</strong> Correct inaccurate or incomplete data
                    </li>
                    <li>
                        <strong>Right to Erasure:</strong> Request deletion of your personal data
                        ("right to be forgotten")
                    </li>
                    <li>
                        <strong>Right to Restrict Processing:</strong> Limit how we use your data
                    </li>
                    <li>
                        <strong>Right to Data Portability:</strong> Receive your data in a structured,
                        machine-readable format
                    </li>
                    <li>
                        <strong>Right to Object:</strong> Object to processing for marketing or
                        profiling purposes
                    </li>
                    <li>
                        <strong>Right to Withdraw Consent:</strong> Withdraw consent at any time
                        without affecting prior processing
                    </li>
                </ul>
                <p>
                    To exercise these rights, please contact us at{" "}
                    <a href={`mailto:${contactEmail}`} className="text-primary hover:underline">
                        {contactEmail}
                    </a>
                    . We will respond within 30 days.
                </p>
            </section>

            <section className="mb-12">
                <h2>8. Third-Party Services</h2>
                <p>We integrate with the following third-party services:</p>
                <ul>
                    <li>
                        <strong>Google Gemini AI:</strong> For CV analysis and AI-powered suggestions
                    </li>
                    <li>
                        <strong>Firebase (Google Cloud):</strong> For secure file storage
                    </li>
                    <li>
                        <strong>MongoDB:</strong> For database services
                    </li>
                    <li>
                        <strong>Upstash:</strong> For rate limiting and caching
                    </li>
                    <li>
                        <strong>Google OAuth:</strong> For social authentication (optional)
                    </li>
                </ul>
                <p>
                    Each service has its own privacy policy governing their data practices.
                </p>
            </section>

            <section className="mb-12">
                <h2>9. International Data Transfers</h2>
                <p>
                    Your information may be transferred to and processed in countries other than
                    your own, including the United States where our service providers operate.
                    We ensure appropriate safeguards are in place through:
                </p>
                <ul>
                    <li>Standard Contractual Clauses (SCCs) with data processors</li>
                    <li>Data Processing Agreements (DPAs) with all vendors</li>
                    <li>Compliance with EU-US Data Privacy Framework where applicable</li>
                </ul>
            </section>

            <section className="mb-12">
                <h2>10. Children's Privacy</h2>
                <p>
                    Our service is not intended for individuals under 16 years of age. We do not
                    knowingly collect personal information from children. If you are a parent or
                    guardian and believe your child has provided us with personal information,
                    please contact us immediately.
                </p>
            </section>

            <section className="mb-12">
                <h2>11. Changes to This Policy</h2>
                <p>
                    We may update this Privacy Policy from time to time. We will notify you of
                    any material changes by posting the new policy on this page and updating the
                    "Last Updated" date. Your continued use of the service after changes
                    constitutes acceptance of the modified policy.
                </p>
            </section>

            <section className="mb-12">
                <h2>12. Contact Us</h2>
                <p>
                    If you have questions or concerns about this Privacy Policy or our data
                    practices, please contact our Data Protection Officer:
                </p>
                <div className="p-4 rounded-lg bg-muted/50 border mt-4">
                    <p className="mb-2">
                        <strong>Email:</strong>{" "}
                        <a href={`mailto:${contactEmail}`} className="text-primary hover:underline">
                            {contactEmail}
                        </a>
                    </p>
                    <p className="mb-2">
                        <strong>Company:</strong> {companyName}
                    </p>
                    <p>
                        <strong>Response Time:</strong> Within 30 business days
                    </p>
                </div>
            </section>
        </article>
    );
}


