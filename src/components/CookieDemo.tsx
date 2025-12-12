"use client";

import { useState } from "react";
import { setAuthCookie, removeAuthCookie } from "@/actions/cookieActions";
import { useRouter } from "next/navigation";

export default function CookieDemo() {
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  async function handleSetCookie() {
    setIsLoading(true);
    try {
      const result = await setAuthCookie();
      setMessage(result.message);
      router.refresh();
    } catch (error) {
      setMessage("Error setting cookie");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRemoveCookie() {
    setIsLoading(true);
    try {
      const result = await removeAuthCookie();
      setMessage(result.message);
      router.refresh();
    } catch (error) {
      setMessage("Error removing cookie");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white/50 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Cookie & Middleware Lab
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Toggle the auth cookie to test the protected admin route.
            </p>
          </div>
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
            Edge Guard
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <button
            onClick={handleSetCookie}
            disabled={isLoading}
            className="w-full rounded-xl bg-secondary-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-secondary-500/30 transition-all hover:bg-secondary-600 hover:-translate-y-0.5 disabled:opacity-70 disabled:translate-y-0"
          >
            Set Auth Cookie
          </button>
          <button
            onClick={handleRemoveCookie}
            disabled={isLoading}
            className="w-full rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:-translate-y-0.5 disabled:opacity-70 disabled:translate-y-0"
          >
            Remove Cookie
          </button>
        </div>

        <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <svg
              className="w-4 h-4 text-secondary-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <span className="font-medium">Middleware active</span>
          </div>
          <a
            href="/admin"
            className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 hover:text-primary-700 hover:underline"
          >
            Visit Admin Area <span aria-hidden>→</span>
          </a>
        </div>
      </div>

      {message && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-sm flex items-center gap-3">
          <div
            className={`h-2 w-2 rounded-full ${
              message.includes("Removed") ? "bg-red-500" : "bg-green-500"
            }`}
          />
          <p className="font-medium text-slate-700">{message}</p>
        </div>
      )}
    </div>
  );
}
