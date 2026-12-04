import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import bg from "../assets/authBg.png";

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "We couldn't create your account.");
      }

      navigate("/customize", { state: { userName: data.name } });
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We couldn't create your account. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main
      className="flex min-h-screen w-full items-center justify-center bg-cover bg-center px-4 py-8 sm:px-6"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-[500px] flex-col items-center justify-center gap-5 rounded-2xl border border-white/10 bg-slate-950/45 px-5 py-8 shadow-lg shadow-black/40 backdrop-blur-md sm:px-8 sm:py-10"
      >
        <h1 className="flex flex-col items-center gap-2 text-center font-sans leading-tight">
          <span className="rounded-full border border-sky-300/50 bg-slate-950/65 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-sky-100 shadow-md backdrop-blur-sm sm:text-sm">
            Register to
          </span>
          <span className="rounded-2xl border border-blue-300/60 bg-slate-950/75 px-4 py-2 text-2xl font-black tracking-tight text-transparent bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text shadow-lg shadow-blue-950/50 backdrop-blur-sm sm:px-5 sm:text-4xl">
            Virtual Assistant
          </span>
          <span className="h-1 w-16 rounded-full bg-gradient-to-r from-sky-300 to-blue-500 shadow-[0_0_12px_rgba(56,189,248,0.8)]" aria-hidden="true" />
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Full name"
          autoComplete="name"
          required
          className="h-12 w-full rounded-lg border-2 border-white/70 bg-slate-950/20 px-4 font-semibold text-white outline-none transition placeholder:font-semibold placeholder:text-white/80 focus:border-sky-300 focus:ring-2 focus:ring-sky-300/40"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          autoComplete="email"
          required
          className="h-12 w-full rounded-lg border-2 border-white/70 bg-slate-950/20 px-4 font-semibold text-white outline-none transition placeholder:font-semibold placeholder:text-white/80 focus:border-sky-300 focus:ring-2 focus:ring-sky-300/40"
        />
        <div className="relative w-full">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password (at least 6 characters)"
            autoComplete="new-password"
            minLength={6}
            required
            className="h-12 w-full rounded-lg border-2 border-white/70 bg-slate-950/20 px-4 pr-14 font-semibold text-white outline-none transition placeholder:font-semibold placeholder:text-white/80 focus:border-sky-300 focus:ring-2 focus:ring-sky-300/40"
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((visible) => !visible)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-sky-200 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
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

        {error && (
          <p role="alert" className="w-full text-sm text-rose-200">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-lg bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 font-bold tracking-wide text-white shadow-lg shadow-blue-950/40 transition duration-200 hover:-translate-y-0.5 hover:from-sky-400 hover:via-blue-500 hover:to-indigo-500 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-wait disabled:opacity-70"
        >
          {isSubmitting ? "Creating account..." : "Register"}
        </button>
        <p className="text-center text-sm font-bold text-white">
          Already have an account?
          <Link
            to="/signin"
            className="ml-2 inline-block rounded-sm bg-white px-1 text-blue-900 transition hover:bg-blue-50"
          >
            Sign in
          </Link>
        </p>
      </form>
    </main>
  );
}

export default SignUp;