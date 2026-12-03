import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Card from "../components/Card";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";
import image6 from "../assets/image6.png";
import image7 from "../assets/image7.png";
import image8 from "../assets/image8.png";

const avatarOptions = [
  { id: 1, image: image1 },
  { id: 2, image: image2 },
  { id: 3, image: image3 },
  { id: 4, image: image4 },
  { id: 5, image: image5 },
  { id: 6, image: image6 },
  { id: 7, image: image7 },
  { id: 8, image: image8 },
];

function Customize() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const initialImage = state?.assistantImage;
  const [selectedAvatar, setSelectedAvatar] = useState(() => {
    if (!initialImage) return avatarOptions[0];
    return (
      avatarOptions.find((option) => option.image === initialImage) || {
        id: "custom",
        image: initialImage,
      }
    );
  });
  const [uploadError, setUploadError] = useState("");

  function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("Choose an image file for your assistant.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        setUploadError("We couldn't read that image. Please try another file.");
        return;
      }

      setSelectedAvatar({ id: "custom", image: reader.result });
      setUploadError("");
    };
    reader.onerror = () => {
      setUploadError("We couldn't read that image. Please try another file.");
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  }

  function handleContinue() {
    navigate("/customize2", {
      state: { assistantImage: selectedAvatar.image },
    });
  }

  function renderCard(option) {
    return (
      <Card
        key={option.id}
        image={option.image}
        label={`avatar ${option.id}`}
        selected={selectedAvatar.id === option.id}
        onClick={() => setSelectedAvatar(option)}
      />
    );
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050816] text-white">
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
          <Link
            to="/home"
            className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            aria-label="Virtual Assistant home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/30 bg-sky-400/10 font-black text-sky-200">
              V
            </span>
            <span className="hidden text-xs font-bold uppercase tracking-[0.18em] text-slate-200 sm:block">
              Virtual Assistant
            </span>
          </Link>

          <div className="flex items-center gap-3 text-xs font-semibold text-slate-400 sm:gap-4 sm:text-sm">
            <span>STEP 1 OF 2</span>
            <span className="flex gap-1.5" aria-label="Step 1 of 2">
              <span className="h-1.5 w-8 rounded-full bg-cyan-300 sm:w-10" />
              <span className="h-1.5 w-8 rounded-full bg-white/15 sm:w-10" />
            </span>
          </div>
        </header>

        <section className="mx-auto mt-12 max-w-4xl text-center sm:mt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-200 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            Make it yours
          </p>
          <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Choose an image
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
            Choose an image for your assistant, or upload one of your own. You
            can give your assistant a name in the next step.
          </p>
        </section>

        <section className="mx-auto mt-10 w-full max-w-[1080px] sm:mt-12">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2 px-1">
            <div>
              <h2 className="text-base font-bold text-white sm:text-lg">
                Choose an image
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Select one image to continue
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              {avatarOptions.length} images
            </span>
          </div>

          <div className="mx-auto grid w-full max-w-[1080px] grid-cols-2 place-items-center gap-3 sm:grid-cols-5 sm:gap-5">
            {avatarOptions.slice(0, 5).map(renderCard)}
          </div>

          <div className="mx-auto mt-3 grid w-full max-w-[900px] grid-cols-2 place-items-center gap-3 sm:mt-5 sm:grid-cols-4 sm:gap-5">
            {avatarOptions.slice(5).map(renderCard)}

            <label
              className={`group relative flex aspect-[4/5] w-full max-w-[220px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border bg-slate-950 text-center transition duration-200 hover:-translate-y-1.5 hover:border-slate-200 hover:shadow-[0_16px_36px_rgba(2,6,23,0.7)] focus-within:ring-2 focus-within:ring-cyan-200 focus-within:ring-offset-2 focus-within:ring-offset-slate-950 ${
                selectedAvatar.id === "custom"
                  ? "border-cyan-200 ring-2 ring-cyan-300/40"
                  : "border-dashed border-white/20"
              }`}
            >
              {selectedAvatar.id === "custom" && (
                <img
                  src={selectedAvatar.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              )}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-slate-950/20"
              />
              <span className="relative flex flex-col items-center gap-3 px-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl text-cyan-100 transition group-hover:border-cyan-200/60 group-hover:bg-cyan-300/10">
                  +
                </span>
                <span className="text-sm font-bold text-white">
                  {selectedAvatar.id === "custom"
                    ? "Change image"
                    : "Upload an image"}
                </span>
                <span className="text-xs text-slate-300">JPG, PNG or GIF</span>
              </span>
              <input
                type="file"
                accept="image/*"
                aria-label="Upload an assistant image"
                onChange={handleUpload}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </label>
          </div>

          {uploadError && (
            <p role="alert" className="mt-4 text-center text-sm text-rose-300">
              {uploadError}
            </p>
          )}
        </section>

        <section className="mx-auto mt-8 flex w-full max-w-[1080px] flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-xl shadow-black/20 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
              <img
                src={selectedAvatar.image}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Image selected
              </p>
              <p className="text-sm font-bold text-white sm:text-base">
                Ready for the next step
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/40 transition hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:w-auto"
          >
            Continue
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
        </section>
      </div>
    </main>
  );
}

export default Customize;
