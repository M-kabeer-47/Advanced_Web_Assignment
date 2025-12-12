"use client";

import { useState } from "react";
import { greetUser } from "@/actions/actions";

export default function GreetForm() {
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setMessage("");

    try {
      const result = await greetUser(formData);
      if (result.success) {
        setMessage(result.message);
      }
    } catch (error) {
      setMessage("Error: Could not connect to server");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full">
      <form action={handleSubmit} className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white/50 p-6 shadow-sm">
          <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-500 mb-4">
            <label htmlFor="name" className="font-bold">
              Enter name
            </label>
            <span className="rounded-full bg-primary-100 px-2 py-1 text-[10px] font-bold text-primary-700">
              Server Action
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full rounded-xl border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/10 transition-all shadow-sm"
              placeholder="Type a name to greet"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto whitespace-nowrap rounded-xl bg-primary-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary-500/30 transition-all hover:bg-primary-700 hover:-translate-y-0.5 disabled:opacity-70 disabled:translate-y-0"
            >
              {isLoading ? "Greeting..." : "Send Greeting"}
            </button>
          </div>
        </div>
      </form>

      {message && (
        <div className="mt-4 rounded-xl border border-secondary-200 bg-secondary-50 p-4 text-sm text-secondary-800 flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-secondary-500 shrink-0" />
          <p className="font-medium">{message}</p>
        </div>
      )}
    </div>
  );
}
