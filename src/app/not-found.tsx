import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center bg-[#030712] px-4">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />
      
      <div className="max-w-md w-full text-center relative z-10 glassmorphism p-8 rounded-3xl border border-white/10 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-accent/15 border border-accent/25 flex items-center justify-center text-accent mx-auto mb-6">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h1 className="font-heading font-black text-4xl text-white mb-3 tracking-tight">404</h1>
        <h2 className="font-heading font-bold text-xl text-white mb-4">Page Not Found</h2>
        <p className="text-sm text-muted-text leading-relaxed mb-8">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white font-black py-3.5 px-6 rounded-xl shadow-lg hover:shadow-secondary/20 transition-all text-xs uppercase tracking-wider w-full"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
