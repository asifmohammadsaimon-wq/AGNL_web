import { Footer } from "@/components/Footer";
import Header from "@/components/Header";
import Head from "next/head";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Head>
        <title>Privacy Policy — Agrigate Network Ltd</title>
        <meta
          name="description"
          content="Agrigate Network Ltd Privacy Policy — Learn how we collect, use, and protect your data while using our mobile and web platforms."
        />
        <meta property="og:title" content="Privacy Policy — Agrigate Network Ltd" />
        <meta
          property="og:description"
          content="Our Privacy Policy explains how we handle your personal information with transparency and care."
        />
        <meta property="og:type" content="website" />
      </Head>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="container mx-auto px-4 mt-20 mb-16 max-w-[80%] text-gray-800 leading-relaxed">
          <header className="mb-6">
            <h1 className="text-2xl font-semibold  mb-2">
              Privacy Policy
            </h1>
            <p>
              <strong>Last Updated:</strong> October 18, 2025
            </p>
            <p className="mt-3">
              Thank you for using <strong>Agrigate</strong>. This Privacy Policy
              explains how we collect, use, disclose, and protect your
              information when you use our mobile app and web panel. By using
              our services, you agree to this policy.
            </p>
          </header>

          <section>
            <h2 className="text-xl font-semibold  mt-6 mb-2">
              1. Information We Collect
            </h2>

            <h5 className="font-semibold mt-3">1.1 Personal Information</h5>
            <ul className="list-disc ml-6">
              <li>
                <strong>Registration Information:</strong> Name, email, phone
                number, and contact details.
              </li>
              <li>
                <strong>Profile Information:</strong> Optional details such as
                location, occupation, and interests.
              </li>
              <li>
                <strong>Verification:</strong> OTP verification data for account
                security.
              </li>
            </ul>

            <h5 className="font-semibold mt-3">1.2 Usage Data</h5>
            <ul className="list-disc ml-6">
              <li>
                App activity, pages visited, features used, and session
                duration.
              </li>
              <li>
                Device details: model, OS, device ID, and network information.
              </li>
              <li>Server logs: IP address, browser type, and access times.</li>
            </ul>

            <h5 className="font-semibold mt-3">1.3 Location Information</h5>
            <p>
              We may collect location data when required by specific features of
              the app.
            </p>

            <h5 className="font-semibold mt-3">1.4 Cookies & Tracking</h5>
            <p>
              We use cookies to store preferences and enhance usability. You can
              disable cookies in your browser settings.
            </p>

            <h2 className="text-xl font-semibold  mt-6 mb-2">
              2. How We Use Your Information
            </h2>

            <h5 className="font-semibold mt-3">2.1 Service Improvement</h5>
            <ul className="list-disc ml-6">
              <li>To manage accounts and deliver personalized experiences.</li>
              <li>To provide customer support and resolve issues.</li>
              <li>
                To improve the performance and security of our services.
              </li>
            </ul>

            <h5 className="font-semibold mt-3">2.2 Communication</h5>
            <ul className="list-disc ml-6">
              <li>To send service updates, promotions, and notifications.</li>
              <li>To inform users about important changes or policy updates.</li>
            </ul>

            <h5 className="font-semibold mt-3">2.3 Security</h5>
            <p>
              We use collected data to protect accounts and prevent fraud or
              misuse.
            </p>

            <h5 className="font-semibold mt-3">2.4 Analytics</h5>
            <p>
              Aggregated data helps us understand usage trends and improve our
              products.
            </p>

            <h2 className="text-xl font-semibold  mt-6 mb-2">
              3. Sharing Your Information
            </h2>
            <ul className="list-disc ml-6">
              <li>
                <strong>Service Providers:</strong> Third-party vendors may
                process data for hosting, analytics, or customer service.
              </li>
              <li>
                <strong>Legal Compliance:</strong> Data may be shared if
                required by law or valid government requests.
              </li>
              <li>
                <strong>Business Transfers:</strong> In case of mergers or
                acquisitions, user data may be part of transferred assets.
              </li>
            </ul>

            <h2 className="text-xl font-semibold  mt-6 mb-2">
              4. Data Security
            </h2>
            <p>
              We use technical and organizational measures to safeguard data.
              However, no system is 100% secure, and we cannot guarantee
              absolute protection.
            </p>

            <h2 className="text-xl font-semibold  mt-6 mb-2">
              5. Your Privacy Rights
            </h2>
            <ul className="list-disc ml-6">
              <li>
                <strong>Access & Update:</strong> You can review or update your
                info via account settings.
              </li>
              <li>
                <strong>Delete:</strong> Request deletion via{" "}
                <a
                  href="mailto:customer-support@agrigate.asia"
                  className=" hover:underline"
                >
                  customer-support@agrigate.asia
                </a>
                .
              </li>
              <li>
                <strong>Opt-out:</strong> You can unsubscribe from promotional
                messages anytime.
              </li>
            </ul>

            <h2 className="text-xl font-semibold  mt-6 mb-2">
              6. Children’s Privacy
            </h2>
            <p>
              Our app is not intended for users under 13. We do not knowingly
              collect data from children under this age. If we learn otherwise,
              such data will be deleted promptly.
            </p>

            <h2 className="text-xl font-semibold  mt-6 mb-2">
              7. Policy Updates
            </h2>
            <p>
              We may update this Privacy Policy periodically. Continued use
              after changes constitutes acceptance.
            </p>

            <h2 className="text-xl font-semibold  mt-6 mb-2">
              8. SMS Permissions Policy
            </h2>
            <p>
              We require SMS permissions solely for OTP-based authentication and
              do not store, share, or sell any SMS data.
            </p>

            <h2 className="text-xl font-semibold  mt-6 mb-2">
              9. Data Collection & Security
            </h2>
            <p>
              SMS data is used only for stated functionalities and handled under
              strict security measures in compliance with applicable data
              protection laws.
            </p>

            <h2 className="text-xl font-semibold  mt-6 mb-2">
              10. Your Control & Consent
            </h2>
            <p>
              You can manage SMS permissions via your device settings.
              Disabling SMS may affect OTP autofill but not other app features.
            </p>

            <h2 className="text-xl font-semibold  mt-6 mb-2">
              11. Contact Us
            </h2>
            <p>
              <strong>Agrigate Network Ltd.</strong>
              <br />
              House No. 9, Road 14, Block-K, Baridhara Diplomatic Zone, Dhaka
              1212
              <br />
              <a
                href="mailto:info@agrigate.asia"
                className=" hover:underline"
              >
                info@agrigate.asia
              </a>
            </p>


          
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
