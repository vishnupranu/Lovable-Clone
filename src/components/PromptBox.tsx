import { useState } from "react";
import { useNavigate } from "react-router-dom";

const suggestions = [
  "a landing page for my startup",
  "an internal admin dashboard",
  "a personal portfolio site",
  "a SaaS pricing page",
];

export default function PromptBox({ placeholder }: { placeholder?: string }) {
  const [value, setValue] = useState("");
  const navigate = useNavigate();

  const submit = () => {
    const prompt = value.trim() || "a beautiful landing page";
    navigate(`/build?prompt=${encodeURIComponent(prompt)}`);
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="rounded-3xl border border-line bg-cream/90 p-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] backdrop-blur">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          rows={2}
          placeholder={placeholder ?? "Ask Lovable to create a landing page for..."}
          className="w-full resize-none bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
        />
        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            aria-label="Add attachment"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white text-muted transition hover:text-ink"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink/70 sm:inline">
              Build
            </span>
            <button
              type="button"
              onClick={submit}
              aria-label="Send message"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition hover:bg-black/80"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setValue(s)}
            className="rounded-full border border-line bg-white/70 px-3 py-1.5 text-xs text-ink/70 backdrop-blur transition hover:bg-white"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
