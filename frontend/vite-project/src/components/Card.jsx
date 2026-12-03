function Card({ image, label, selected, onClick }) {
  return (
    <button
      type="button"
      aria-label={`Select ${label}`}
      aria-pressed={selected}
      onClick={onClick}
      className={`group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border bg-slate-950 text-left shadow-lg transition duration-200 hover:-translate-y-1.5 hover:border-slate-200 hover:shadow-[0_16px_36px_rgba(2,6,23,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
        selected
          ? "border-cyan-200 ring-2 ring-cyan-300/40"
          : "border-white/10"
      }`}
    >
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-slate-950/10"
      />
      <span
        aria-hidden="true"
        className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-md ${
          selected
            ? "border-cyan-200 bg-cyan-300 text-slate-950"
            : "border-white/30 bg-slate-950/40 text-transparent"
        }`}
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="m5 10 3.2 3.2L15.5 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </button>
  );
}

export default Card;
