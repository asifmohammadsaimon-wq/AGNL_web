import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/components/agrigate-app/HomePage";
import "../../components/agrigate-app/styles/app-page.css";

export default function AppPage() {
  return (
    <>
      <Header />
      <main className="agrigate-app-page">
        <HomePage />
      </main>
      <Footer />
    </>
  );
}
