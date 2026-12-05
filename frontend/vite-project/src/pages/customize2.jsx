import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import defaultAssistantImage from "../assets/image1.png";

function Customize2() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const assistantImage = state?.assistantImage || defaultAssistantImage;
  const [assistantName, setAssistantName] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const name = assistantName.trim();

    if (!name) {
      setError("Enter a name for your assistant to continue.");
      return;
    }

    try {
      const response = await fetch("/api/user/update", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assistantName: name }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Could not save the assistant name.");
      }
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save the assistant name.",
      );
      return;
    }

    navigate("/home", {
      state: { assistantImage, assistantName: name, userName: state?.userName },
    });
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-[28rem] h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-7 sm:pt-8 lg:px-10">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/30 bg-sky-400/10 font-black text-sky-200">
              V
            </span>
            <span className="hidden text-xs font-bold uppercase tracking-[0.18em] text-slate-200 sm:block">
              Virtual Assistant
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold text-slate-400 sm:gap-4 sm:text-sm">
            <span>STEP 2 OF 2</span>
            <span className="flex gap-1.5" aria-label="Step 2 of 2">
              <span className="h-1.5 w-8 rounded-full bg-cyan-300 sm:w-10" />
              <span className="h-1.5 w-8 rounded-full bg-cyan-300 sm:w-10" />
            </span>
          </div>
        </header>

        <section className="mx-auto mt-10 max-w-5xl sm:mt-16">
          <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/30 backdrop-blur sm:gap-10 sm:p-8 md:grid-cols-[0.8fr_1.2fr] md:p-10">
            <div className="mx-auto w-full max-w-xs">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-slate-950 p-2 shadow-xl shadow-blue-950/40">
                <img
                  src={assistantImage}
                  alt="Selected assistant image"
                  className="aspect-[4/5] w-full rounded-xl object-cover"
                />
              </div>
              <p className="mt-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Your chosen image
              </p>
            </div>

            <div className="mx-auto w-full max-w-lg">
              <p className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-200 sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                One last thing
              </p>
              <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
                What should we call your assistant?
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
                Give your assistant a name that feels like yours. You can
                always change it later.
              </p>

              <form onSubmit={handleSubmit} className="mt-7">
                <label
                  htmlFor="assistant-name"
                  className="mb-2 block text-sm font-semibold text-slate-200"
                >
                  Assistant name
                </label>
                <input
                  id="assistant-name"
                  name="assistantName"
                  type="text"
                  value={assistantName}
                  onChange={(event) => {
                    setAssistantName(event.target.value);
                    setError("");
                  }}
                  placeholder="e.g. Alex"
                  autoComplete="off"
                  maxLength={32}
                  required
                  className="h-12 w-full rounded-xl border border-white/15 bg-slate-950/70 px-4 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20"
                />
                <div className="mt-2 flex items-center justify-between gap-3">
                  {error ? (
                    <p role="alert" className="text-sm text-rose-300">
                      {error}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Choose a name up to 32 characters.
                    </p>
                  )}
                  <span className="shrink-0 text-xs tabular-nums text-slate-500">
                    {assistantName.length}/32
                  </span>
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Finally, create your assistant
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="M4 10h12m-5-5 5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>

              <Link
                to="/customize"
                state={{ assistantImage, userName: state?.userName }}
                className="mt-5 inline-flex w-full justify-center rounded-lg py-2 text-sm font-semibold text-slate-400 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
              >
                Back to image selection
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Customize2;