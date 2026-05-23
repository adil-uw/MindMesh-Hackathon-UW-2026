"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function WaitlistCTA() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-br from-slate-900/90 via-purple-950/40 to-slate-900/90 p-8 md:p-12 lg:p-16"
        >
          {/* Glow effects */}
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-600/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                Be Among the First to Experience the Future
              </h2>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Join our exclusive waitlist and get early access to revolutionary AI
                agent technology.
              </p>
              <p className="text-sm text-purple-300/90 mb-8 font-medium">
                500+ developers already on the waitlist
              </p>
              <Button className="text-base px-8 py-4" showArrow>
                Join Waiting List
              </Button>
              <p className="text-xs text-slate-500 mt-6">
                No credit card required • Early access available
              </p>
            </div>

            <div className="flex justify-center md:justify-end">
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 2, 0],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-3xl blur-2xl opacity-40 scale-110" />
                <div className="relative flex h-40 w-40 md:h-52 md:w-52 items-center justify-center rounded-3xl border border-purple-500/40 bg-gradient-to-br from-purple-900/80 to-blue-900/60 shadow-2xl shadow-purple-500/30">
                  <Mail className="h-20 w-20 md:h-28 md:w-28 text-purple-300 drop-shadow-lg" strokeWidth={1.2} />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
