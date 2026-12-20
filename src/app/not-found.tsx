import type { Metadata } from "next";
import ErrorDigits from "@/components/ErrorDigits";

const agnlNotFoundPageClasses = [
  "[body:has(&)]:overflow-hidden [body:has(&)]:[overscroll-behavior:none]",
  "[html:has(&)]:overflow-hidden [html:has(&)]:[overscroll-behavior:none]",
  "[body:has(&)_a[aria-label='Chat_on_WhatsApp']]:hidden",
  "fixed inset-0 w-screen h-screen h-dvh overflow-hidden [background:#f8fbf1_url('/404-scene.png')_center_/_contain_no-repeat]",
].join(" ");

export const metadata: Metadata = { title: "404 – Page Not Found | Agrigate" };

export default function NotFound() {
  return (
    <main className={`agnl-not-found-page ${agnlNotFoundPageClasses}`}>
      <h1 className="sr-only">404: Page Not Found</h1>
      <p className="sr-only">
        Oops! The page you are looking for has flown away.
        While you’re here feed the fishes if you may.
      </p>
      <ErrorDigits />
    </main>
  );
}
