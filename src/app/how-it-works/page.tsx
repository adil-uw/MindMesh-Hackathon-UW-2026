import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "How It Works — MindMesh",
  description:
    "See how MindMesh captures interactions, builds persistent memory, learns from production, and powers smarter AI agents.",
};

export default function HowItWorksPage() {
  return (
    <main className="relative min-h-screen bg-[#020617]">
      <div className="absolute inset-0 bg-mesh grid-pattern pointer-events-none opacity-60" />
      <Navbar />

      <div className="relative pt-24 pb-12 md:pt-28 md:pb-16 px-4 md:px-8">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-purple-500/10">
            <Image
              src="/how-it-works.png"
              alt="How MindMesh powers smarter AI agents — capture interactions, build persistent memory, learn from production, and power smarter AI agents"
              width={1920}
              height={1080}
              className="w-full h-auto"
              priority
              quality={95}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
