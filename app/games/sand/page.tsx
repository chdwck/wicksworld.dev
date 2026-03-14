import { BackToMainPage } from "@/app/components/BackToMainPage";
import { Footer } from "@/app/components/Footer";
import SandCanvas from "./SandCanvas";

export default function Sand() {
  return (
    <>
      <main>
        <div className="w-screen aspect-9/16 md:aspect-video">
          <SandCanvas />
        </div>
        <div className="prose dark:prose-invert p-4 max-w-prose mx-auto">
          <BackToMainPage />
        </div>
      </main>
      <Footer />
    </>
  );
}
