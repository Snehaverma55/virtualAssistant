import { Link, useLocation } from "react-router-dom";
import defaultAssistantImage from "../assets/hero.png";

const features = [
  {
    number: "01",
    title: "Make it yours",
    description:
      "Create an assistant that feels personal and fits the way you like to work.",
  },
  {
    number: "02",
    title: "Keep things simple",
    description:
      "Bring your everyday questions and tasks to one clear, welcoming place.",
  },
  {
    number: "03",
    title: "Get started in moments",
    description:
      "Create an account and begin shaping your assistant whenever you are ready.",
  },
];

function Home() {
  const { state } = useLocation();
  const assistantImage = state?.assistantImage || defaultAssistantImage;
  const assistantName = state?.assistantName;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-80 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <Link to="/home" className="flex items-center gap-3" aria-label="Home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/30 bg-sky-400/10 text-lg font-black text-sky-200">
            V
          </span>
          <span className="text-sm font-bold uppercase tracking-[0.18em] text-slate-100 sm:text-base">
            Virtual Assistant
          </span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-6">
          <Link
            to="/signin"
            className="text-sm font-semibold text-slate-300 transition hover:text-white"
          >
            Sign in
          </Link>
          <Link
            to="/signup"
            className="rounded-lg border border-sky-300/40 bg-sky-300/10 px-4 py-2.5 text-sm font-bold text-sky-100 transition hover:border-sky-200 hover:bg-sky-300/20"
          >
            Get started
          </Link>
        </nav>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-8 sm:px-8 md:pb-28 lg:grid-cols-[1fr_0.9fr] lg:gap-6 lg:px-12 lg:pt-12">
        <div className="max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-sky-200 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
            A more personal kind of help
          </p>
          <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Meet your new
            <span className="mt-2 block bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">
              virtual assistant.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            A helpful space for your questions, ideas, and everyday tasks.
            Start with an assistant that you can make your own.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/signup"
              className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500 sm:text-base"
            >
              Create your assistant
            </Link>
            <Link
              to="/signin"
              className="rounded-xl border border-white/15 px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:border-sky-200/50 hover:bg-white/5 sm:text-base"
            >
              I already have an account
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate-500">
            No complicated setup. Just a few steps to get started.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div
            aria-hidden="true"
            className="absolute inset-8 rounded-full bg-blue-500/20 blur-3xl"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/90 to-blue-950/70 p-3 shadow-2xl shadow-blue-950/50">
            <img
              src={assistantImage}
              alt={
                assistantName
                  ? `${assistantName} virtual assistant`
                  : "A glowing virtual assistant"
              }
              className="aspect-[4/5] w-full rounded-[1.5rem] object-cover object-top"
            />
            <div className="absolute inset-x-3 bottom-3 rounded-b-[1.5rem] bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-transparent px-6 pb-6 pt-16 sm:px-8 sm:pb-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
                {assistantName
                  ? `${assistantName} is ready to help`
                  : "Here when you need it"}
              </p>
              <p className="mt-2 text-xl font-bold text-white sm:text-2xl">
                Your day, with a little more help.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10 bg-slate-950/50">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-300">
              A good place to begin
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Helpful by design.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-sky-300/30 hover:bg-white/[0.05] sm:p-7"
              >
                <p className="text-sm font-bold tracking-widest text-sky-300">
                  {feature.number}
                </p>
                <h3 className="mt-5 text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-400">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-6 text-center text-sm text-slate-500">
        Virtual Assistant
      </footer>
    </main>
  );
}

export default Home;