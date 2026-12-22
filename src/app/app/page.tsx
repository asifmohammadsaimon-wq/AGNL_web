import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/components/agrigate-app/HomePage";

const agrigateAppPageClasses = [
  "[--green:#367c38] [--forest:#104129] [--lime:#bfdd70] [--lime-soft:#b6d967] [--ink:#242224] [--page-tint:#f7faf1] block [margin:0] [padding:66.438px_0_0]",
  "[background:#fff] [color:var(--ink)] [font-family:inherit] text-[16px] font-normal [line-height:normal] [letter-spacing:normal] [-webkit-font-smoothing:antialiased]",
  "[:where(&)_button]:[font:inherit]",
  "[:where(&)_a]:[font:inherit]",
  "[:where(&)_img]:max-w-none [:where(&)_img]:h-auto",
  "[:where(&)_sup]:[line-height:inherit] [:where(&)_sup]:[vertical-align:super]",
  "[:where(&)_:focus-visible]:[outline:2px_solid_var(--green)] [:where(&)_:focus-visible]:[outline-offset:3px]",
  "[&_.sr-only]:[border:0]",
  "min-[768px]:pt-[79px]",
].join(" ");

export default function AppPage() {
  return (
    <>
      <Header appMobile />
      <main className={`agrigate-app-page ${agrigateAppPageClasses}`}>
        <HomePage />
      </main>
      <Footer appMobile />
    </>
  );
}
