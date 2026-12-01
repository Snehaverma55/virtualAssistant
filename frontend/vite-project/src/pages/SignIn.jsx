import React, { useState } from "react";
import bg from "../assets/authBg.png";

function SignIn() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center bg-cover bg-center px-4"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form className="flex w-full max-w-[500px] flex-col items-center justify-center gap-5 rounded-2xl bg-[#0000001a] px-6 py-10 shadow-lg shadow-black/40 backdrop-blur-[2px]">
        <h1 className="flex flex-col items-center gap-2 text-center font-sans leading-tight">
          <span className="rounded-full border border-sky-300/50 bg-slate-950/65 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-sky-100 shadow-md backdrop-blur-sm sm:text-sm">
            Welcome back
          </span>
          <span className="rounded-2xl border border-blue-300/60 bg-slate-950/75 px-5 py-2 text-3xl font-black tracking-tight text-transparent bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text shadow-lg shadow-blue-950/50 backdrop-blur-sm sm:text-4xl">
            Virtual Assistant
          </span>
          <span
            className="h-1 w-16 rounded-full bg-gradient-to-r from-sky-300 to-blue-500 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
            aria-hidden="true"
          />
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          autoComplete="email"
          className="h-12 w-full rounded-lg border-2 border-white/80 bg-transparent px-4 font-semibold text-white placeholder:font-semibold placeholder:text-white outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-300/40"
        />

        <div className="relative w-full">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            autoComplete="current-password"
            className="h-12 w-full rounded-lg border-2 border-white/80 bg-transparent px-4 pr-12 font-semibold text-white placeholder:font-semibold placeholder:text-white outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-300/40"
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((visible) => !visible)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-sky-200 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              {showPassword ? (
                <>
                  <path d="M3 3l18 18" />
                  <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                  <path d="M9.9 5.2A10.7 10.7 0 0112 5c5 0 8.3 4.5 9 7-.3 1.2-1.1 2.5-2.3 3.6" />
                  <path d="M6.2 6.2C4.4 7.4 3.3 9.2 3 12c.7 2.5 4 7 9 7 1.1 0 2.1-.2 3-.6" />
                </>
              ) : (
                <>
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              )}
            </svg>
          </button>
        </div>

        <button
          type="submit"
          className="h-12 w-full rounded-lg bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 font-bold tracking-wide text-white shadow-lg shadow-blue-950/40 transition duration-200 hover:-translate-y-0.5 hover:from-sky-400 hover:via-blue-500 hover:to-indigo-500 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
        >
          Sign in
        </button>

        <a href="/signup" className="text-sm font-bold text-white">
          Don&apos;t have an account?
          <span className="ml-1 inline-block rounded-sm bg-white px-1 pt-0 pb-px font-extrabold leading-tight text-blue-900 transition hover:bg-blue-50">
            Sign up
          </span>
        </a>
      </form>
    </div>
  );
}

export default SignIn;
