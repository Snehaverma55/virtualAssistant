import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import defaultAssistantImage from "../assets/hero.png";

function Home() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const assistantImage = state?.assistantImage || defaultAssistantImage;
  const assistantName = state?.assistantName?.trim() || "your assistant";

  async function handleLogout() {
    setLogoutError("");
    setIsLoggingOut(true);

    try {
      const response = await fetch("/api/auth/logout");
      if (!response.ok) {
        throw new Error("Could not log out. Please try again.");
      }

      navigate("/signin", { replace: true });
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : "Could not log out. Please try again.",
      );
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#030529] via-[#03031b] to-black text-white">
      <header className="absolute right-4 top-4 z-20 flex flex-col items-end gap-3 sm:right-6 sm:top-6">
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="min-h-10 rounded-full bg-white px-5 py-2 text-xs font-semibold text-slate-950 shadow-sm transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-wait disabled:opacity-70 sm:text-sm"
        >
          {isLoggingOut ? "Logging out..." : "Log Out"}
        </button>
        <Link
          to="/customize"
          state={{ assistantImage, userName: state?.userName }}
          className="inline-flex min-h-10 items-center justify-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 shadow-sm transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:px-5 sm:text-sm"
        >
          Customize your Assistant
        </Link>
        {logoutError && (
          <p role="alert" className="max-w-56 text-right text-xs text-rose-200">
            {logoutError}
          </p>
        )}
      </header>

      <section className="flex min-h-screen items-center justify-center px-5 pb-8 pt-28 sm:pt-24">
        <div className="w-[min(48vw,220px)] min-w-36 text-center">
          <img
            src={assistantImage}
            alt={`${assistantName} assistant`}
            className="aspect-[2/3] w-full object-cover"
          />
          <p className="mt-2 text-xs font-semibold text-white sm:text-sm">
            I&apos;m {assistantName}
          </p>
        </div>
      </section>
    </main>
  );
}

export default Home;
