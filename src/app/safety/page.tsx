// app/safety/page.tsx or pages/safety.tsx

import Head from "next/head";
import Header from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function SafetyPage() {
    return (
        <>
            <Head>
                <title>Child Safety & CSAE Standards — Agrigate Network Ltd</title>
                <meta
                    name="description"
                    content="OUR STANDARDS: How we prevent, detect, report and respond to child sexual abuse & exploitation (CSAE) on OUR APP and services."
                />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta charSet="utf-8" />
            </Head>

            <Header />

            <main className="px-6 mt-16 py-10 text-[#111] font-[system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial] leading-relaxed max-w-[80%] mx-auto">
                <header className="mb-6">
                    <h1 className="text-2xl font-semibold mb-1">
                        Child Safety: Standards & Reporting (CSAE)
                    </h1>
                    <p>
                        <strong>Effective:</strong>{" "}
                        <time dateTime="2025-10-15">October 15, 2025</time>
                    </p>
                    <p className="mt-3">
                        At <strong>Agrigate Network Ltd</strong>, we are committed to
                        preventing, detecting, and responding promptly to child sexual abuse
                        and exploitation (CSAE) across our services. This page explains our
                        standards, detection practices, reporting process, and cooperation
                        with law enforcement and specialized child protection organizations.
                    </p>
                </header>

                <section className="space-y-4">
                    <h2 className="text-lg font-semibold mt-6">Scope</h2>
                    <p>
                        This policy applies to all user content, communications, images,
                        videos, metadata, and any features of the app or services that host
                        user-generated content or user interactions.
                    </p>

                    <h2 className="text-lg font-semibold mt-6">Definitions</h2>
                    <ul className="list-disc ml-6">
                        <li>
                            <strong>CSAE:</strong> Child sexual abuse or exploitation content,
                            including sexual content involving minors, sexual conduct, or
                            sexualized imagery of persons under 18.
                        </li>
                        <li>
                            <strong>Child/Minor:</strong> Any person under 18 years of age.
                        </li>
                    </ul>

                    <h2 className="text-lg font-semibold mt-6">Prohibited Content</h2>
                    <p>
                        All CSAE and sexual content involving minors is strictly prohibited.
                        This includes distribution, hosting, sharing, searching for, or
                        requesting such content on our platform.
                    </p>

                    <h2 className="text-lg font-semibold mt-6">Detection & Moderation</h2>
                    <p>
                
                        Detected CSAE content is removed immediately and preserved only as
                        required for safe reporting and investigation.
                    </p>

                    <h2 className="text-lg font-semibold mt-6">
                        Reporting & Takedown Process
                    </h2>
                    <ol className="list-decimal ml-6 space-y-1">
                        <li>
                            If you find suspected CSAE content or behavior, please report it
                            immediately at: email{" "}
                            <a
                                href="mailto:info@agrigate.asia"
                                className="text-blue-700 underline"
                            >
                                info@agrigate.asia
                            </a>
                            .
                        </li>
                        <li>
                            We review reports 24/7 and will remove confirmed CSAE content
                            without delay.
                        </li>
                        <li>
                            We preserve relevant evidence (content, metadata, account logs)
                            and share it with law enforcement and recognized child protection
                            agencies where legally permitted or required.
                        </li>
                    </ol>

                    <h2 className="text-lg font-semibold mt-6">
                        Cooperation with Authorities & Child Protection Organizations
                    </h2>
                    <p>
                        We cooperate with local and international law enforcement and
                        organizations (for example, law enforcement and vetted hotlines) and
                        will submit required reports in accordance with applicable laws. We
                        may also proactively report content identified through our systems.
                    </p>

                    <h2 className="text-lg font-semibold mt-6">Account Actions</h2>
                    <p>
                        Accounts that post, distribute, or seek CSAE content will be
                        suspended or terminated and may be blocked permanently. In serious
                        cases we will provide preserved evidence to law enforcement.
                    </p>

                    <h2 className="text-lg font-semibold mt-6">
                        Data Retention & Privacy
                    </h2>
                    <p>
                        We retain removed content and limited logs for investigation and
                        legal compliance in accordance with our Privacy Policy. Any evidence
                        shared with law enforcement will be handled securely and only when
                        necessary.
                    </p>

                    <h2 className="text-lg font-semibold mt-6">Support for Survivors</h2>
                    <p>
                        If you or someone you know needs immediate assistance, please
                        contact your local emergency services. You can also find helpful
                        information and links to recognized child protection and survivor
                        support organizations on our{" "}
                        <a
                            href="mailto:info@agrigate.asia"
                            className="text-blue-700 underline"
                        >
                            info@agrigate.asia
                        </a>
                    </p>

                    <h2 className="text-lg font-semibold mt-6">Contact</h2>
                    <p>
                        For questions about this policy or to report an incident, contact:{" "}
                        <a
                            href="mailto:info@agrigate.asia"
                            className="text-blue-700 underline"
                        >
                            info@agrigate.asia
                        </a>
                    </p>

                    <p>
                        {/* <a
                            href="https://yourcompany.com/report"
                            className="inline-block mt-3 px-4 py-2 border border-blue-600 rounded-md text-blue-700 hover:bg-blue-50 transition"
                        >
                            Report suspected CSAE
                        </a> */}
                    </p>

                    <hr className="my-6" />

                    <footer className="text-sm text-gray-600">
                        <p>Last updated: October 15, 2025 — Agrigate Network Ltd.</p>
                    </footer>
                </section>
            </main>

            <Footer />
        </>
    );
}
