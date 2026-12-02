"use client";

import { useState } from "react";
import Link from "next/link";

export default function AdminPanelPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage("Please enter both your email address and password.");
      setStatusMessage(null);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      setStatusMessage(null);
      return;
    }

    setStatusMessage(
      `Credentials ready for ${trimmedEmail}. Backend authentication will be connected in the next step.`
    );
  };

  return (
    <div className="relative min-h-screen flex flex-col text-[#E8EFEA] antialiased selection:bg-[#E8C87A] selection:text-[#040D08]">
      {/* Minimal Responsive Top Header */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#05170F]/85 border-b border-[#1E4D35]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex flex-col group focus:outline-none">
            <span className="font-serif text-2xl sm:text-[26px] font-semibold tracking-wide text-[#FAF7F0] group-hover:text-[#E8C87A] transition-colors leading-none">
              Bizenra
            </span>
            <span className="text-[10px] tracking-[0.3em] font-sans font-medium text-[#C5A566] uppercase mt-1 leading-none">
              Admin Portal
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#072016] border border-[#194732] text-xs sm:text-[13px] font-medium text-[#CBE0D4] hover:text-[#E8C87A] hover:border-[#E8C87A]/40 transition-colors shrink-0"
          >
            <span>&larr;</span>
            <span>Back to Website</span>
          </Link>
        </div>
      </header>

      {/* Centered Responsive Login Container */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="w-full max-w-md">
          <div className="rounded-2xl sm:rounded-3xl bg-[#040E08]/88 border border-[#173D29]/80 p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-md">
            {/* Header Badge & Title */}
            <div className="text-center mb-7 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#062013] border border-[#18482F] text-[#C5A566] text-[10.5px] font-semibold tracking-[0.2em] uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8C87A]" />
                <span>Restricted Access</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#FAF7F0] tracking-tight leading-tight mb-2">
                Admin Sign In
              </h1>
              <p className="text-xs sm:text-sm text-[#9CB8A8] font-light leading-relaxed">
                Enter your administrator credentials to access the Bizenra control panel.
              </p>
            </div>

            {/* Login Form (2 Inputs: Email & Password) */}
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Input 1: Email */}
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-medium text-[#FAF7F0] mb-1.5 tracking-wide"
                >
                  Email Address <span className="text-[#E8C87A]">*</span>
                </label>
                <div className="relative">
                  <input
                    id="admin-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@bizenra.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#03110A] border border-[#173E2B] text-sm sm:text-[15px] text-[#FAF7F0] placeholder-[#4B6C5B] focus:outline-none focus:border-[#E8C87A] focus:ring-1 focus:ring-[#E8C87A]/40 transition-colors"
                  />
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B8E7D] pointer-events-none">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Input 2: Password */}
              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-medium text-[#FAF7F0] mb-1.5 tracking-wide"
                >
                  Password <span className="text-[#E8C87A]">*</span>
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-12 py-3 rounded-xl bg-[#03110A] border border-[#173E2B] text-sm sm:text-[15px] text-[#FAF7F0] placeholder-[#4B6C5B] focus:outline-none focus:border-[#E8C87A] focus:ring-1 focus:ring-[#E8C87A]/40 transition-colors"
                  />
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B8E7D] pointer-events-none">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <rect x="5" y="11" width="14" height="10" rx="2" />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 11V7a4 4 0 118 0v4"
                      />
                    </svg>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#7A9E8D] hover:text-[#E8C87A] transition-colors"
                  >
                    {showPassword ? (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Validation / Status Feedback */}
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#2A0E0E]/80 border border-[#7F2D2D] px-3.5 py-2.5 text-xs text-[#F5B7B7] leading-relaxed"
                >
                  {errorMessage}
                </div>
              )}

              {statusMessage && (
                <div
                  role="status"
                  className="rounded-xl bg-[#072416]/90 border border-[#1E5639] px-3.5 py-2.5 text-xs text-[#BEE5CE] leading-relaxed"
                >
                  {statusMessage}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="cursor-pointer w-full py-3.5 px-6 rounded-xl bg-[#E8C87A] hover:bg-[#F3DA96] active:scale-[0.99] text-[#05160E] text-sm font-semibold tracking-wide transition-all shadow-[0_4px_20px_rgba(232,200,122,0.22)] flex items-center justify-center gap-2"
              >
                <span>Sign In to Admin Panel</span>
                <span>&rarr;</span>
              </button>
            </form>

            {/* Footer Note */}
            <div className="mt-6 pt-5 border-t border-[#133524] text-center">
              <p className="text-[11px] text-[#6E8E7D] font-light">
                Protected Bizenra Administrative Environment
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
