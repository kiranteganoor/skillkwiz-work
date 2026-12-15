"use client";

import { CheckCircle } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 px-4 py-8" role="dialog" aria-modal="true" aria-labelledby="success-title">
      <div className="w-full max-w-lg rounded-2xl border border-white/20 bg-[#102d60] p-8 text-center text-white shadow-2xl">
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>
      </div>

      <h2 id="success-title" className="mb-4 text-3xl font-semibold">{title}</h2>
      <p className="text-gray-300 mb-8 max-w-md mx-auto">{message}</p>

      <button
        onClick={onContinue}
        className="px-10 py-3 rounded-md bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-90 font-medium"
      >
        {buttonText}
      </button>
      </div>
    </div>
  );
}
