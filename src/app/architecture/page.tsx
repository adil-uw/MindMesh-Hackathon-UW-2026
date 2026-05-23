import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Architecture — MindMesh",
  description:
    "MindMesh system architecture — client layer, API gateway, core services, memory and learning layer, and observability.",
};

export default function ArchitecturePage() {
  return (
    <main className="relative min-h-screen bg-[#020617]">
      <div className="absolute inset-0 bg-mesh grid-pattern pointer-events-none opacity-60" />
      <Navbar />

      <div className="relative pt-24 pb-12 md:pt-28 md:pb-16 px-4 md:px-8">
        <div className="mx-auto max-w-[1400px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="mb-6 text-center md:text-left">
            <p className="text-sm md:text-base font-semibold tracking-[0.15em] text-purple-400 uppercase mb-2">
              Explore Architecture
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              MindMesh System Architecture
            </h1>
            <p className="text-slate-400 mt-2 text-sm md:text-base max-w-2xl">
              End-to-end AI memory infrastructure — from client integrations through
              memory orchestration, production learning, and observability.
            </p>
          </div>

          <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-purple-500/10">
            <Image
              src="/architecture.png"
              alt="MindMesh system architecture diagram showing client layer, API gateway, core services, memory and learning layer, external systems, response engine, and observability"
              width={2400}
              height={1600}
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
