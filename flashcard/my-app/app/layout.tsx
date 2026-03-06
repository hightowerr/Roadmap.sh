import type { Metadata } from "next";
import Providers from "@/components/Providers";
import "./globals.css";
import "@/styles/flashcard.css";
import "@/styles/app.css";
import "@/styles/navigation.css";
import "@/styles/progress.css";
import "@/styles/desktop.css";

export const metadata: Metadata = {
  title: "JavaScript Flashcards",
  description: "Learn JavaScript with nostalgic Windows 98 flashcards",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Desktop Icons Layer - Behind everything */}
        <div className="desktop-icons-container" aria-hidden="true">
          <div className="desktop-icon desktop-icon--my-computer">
            <img
              src="/icons/desktop/my-computer.svg"
              alt=""
              className="desktop-icon__image"
              draggable="false"
            />
            <span className="desktop-icon__label">My Computer</span>
          </div>

          <div className="desktop-icon desktop-icon--recycle-bin">
            <img
              src="/icons/desktop/recycle-bin.svg"
              alt=""
              className="desktop-icon__image"
              draggable="false"
            />
            <span className="desktop-icon__label">Recycle Bin</span>
          </div>

          <div className="desktop-icon desktop-icon--my-documents">
            <img
              src="/icons/desktop/my-documents.svg"
              alt=""
              className="desktop-icon__image"
              draggable="false"
            />
            <span className="desktop-icon__label">My Documents</span>
          </div>

          <div className="desktop-icon desktop-icon--network">
            <img
              src="/icons/desktop/network.svg"
              alt=""
              className="desktop-icon__image"
              draggable="false"
            />
            <span className="desktop-icon__label">Network Neighborhood</span>
          </div>

          <div className="desktop-icon desktop-icon--internet">
            <img
              src="/icons/desktop/internet.svg"
              alt=""
              className="desktop-icon__image"
              draggable="false"
            />
            <span className="desktop-icon__label">Internet Explorer</span>
          </div>

          <div className="desktop-icon desktop-icon--briefcase">
            <img
              src="/icons/desktop/briefcase.svg"
              alt=""
              className="desktop-icon__image"
              draggable="false"
            />
            <span className="desktop-icon__label">My Briefcase</span>
          </div>
        </div>

        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
