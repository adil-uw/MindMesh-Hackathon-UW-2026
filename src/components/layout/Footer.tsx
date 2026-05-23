import { Brain } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/50 py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-white">MindMesh</span>
          </Link>
          <p className="text-sm text-slate-500 text-center">
            AI memory infrastructure for production learning. © {new Date().getFullYear()} MindMesh.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="#product" className="hover:text-slate-300 transition-colors">
              Product
            </Link>
            <Link href="#use-cases" className="hover:text-slate-300 transition-colors">
              Use Cases
            </Link>
            <Link href="/architecture" className="hover:text-slate-300 transition-colors">
              Architecture
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
