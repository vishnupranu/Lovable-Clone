import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Logo from "../components/Logo";
import GeneratedPreview from "../components/ide/GeneratedPreview";
import CodeView from "../components/ide/CodeView";
import { useAuth } from "../auth/AuthContext";

type Msg = { role: "user" | "assistant"; text: string; steps?: string[] };

const buildSteps = [
  "Analyzing your request",
  "Scaffolding project structure",
  "Generating components",
  "Wiring up styles with Tailwind",
  "Composing the landing page",
  "Finalizing preview",
];

type Device = "desktop" | "tablet" | "mobile";
const deviceWidths: Record<Device, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

export default function Build() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const initialPrompt = params.get("prompt") || "a beautiful landing page";

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const initialMessages = (text: string): Msg[] => [
    { role: "user", text },
    { role: "assistant", text: `Building "${text}" for you…`, steps: buildSteps },
  ];

  const [prompt, setPrompt] = useState(initialPrompt);
  const [messages, setMessages] = useState<Msg[]>(() => initialMessages(initialPrompt));
  const [input, setInput] = useState("");
  const [building, setBuilding] = useState(true);
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [device, setDevice] = useState<Device>("desktop");
  const scrollRef = useRef<HTMLDivElement>(null);

  // run a simulated build for a given prompt
  const runBuild = (text: string) => {
    setMessages((m) => [...m, ...initialMessages(text)]);
    setBuilding(true);
    setVisibleSteps(0);
  };

  // animate steps
  useEffect(() => {
    if (!building) return;
    if (visibleSteps >= buildSteps.length) {
      const t = setTimeout(() => {
        setBuilding(false);
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            text: "Done! I've created your app. Open the preview on the right — ask me to tweak anything (colors, copy, sections) and I'll update it.",
          },
        ]);
      }, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisibleSteps((s) => s + 1), 650);
    return () => clearTimeout(t);
  }, [building, visibleSteps]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, visibleSteps]);

  const send = () => {
    const text = input.trim();
    if (!text || building) return;
    setInput("");
    setPrompt(text);
    runBuild(text);
  };

  const previewKey = useMemo(() => prompt + (building ? "-b" : ""), [prompt, building]);

  return (
    <div className="flex h-screen flex-col bg-cream">
      {/* top bar */}
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-line bg-white px-3">
        <div className="flex items-center gap-3">
          <Logo withText={false} />
          <Link to="/" className="text-sm text-muted hover:text-ink">Dashboard</Link>
          <span className="text-line">/</span>
          <span className="flex items-center gap-1 text-sm font-medium">
            {projectName(prompt)}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-muted">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
        </div>

        {/* center toggle */}
        <div className="flex items-center gap-1 rounded-full border border-line bg-cream p-0.5">
          <button
            onClick={() => setTab("preview")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${tab === "preview" ? "bg-white shadow-sm" : "text-muted"}`}
          >
            Preview
          </button>
          <button
            onClick={() => setTab("code")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${tab === "code" ? "bg-white shadow-sm" : "text-muted"}`}
          >
            Code
          </button>
        </div>

        <div className="flex items-center gap-2">
          {tab === "preview" && (
            <div className="hidden items-center gap-1 rounded-full border border-line bg-cream p-0.5 sm:flex">
              {(["desktop", "tablet", "mobile"] as Device[]).map((d) => (
                <button
                  key={d}
                  onClick={() => setDevice(d)}
                  aria-label={d}
                  className={`rounded-full px-2 py-1 transition ${device === d ? "bg-white shadow-sm" : "text-muted"}`}
                >
                  <DeviceIcon device={d} />
                </button>
              ))}
            </div>
          )}
          <button className="btn-ghost h-8 px-3 py-0 text-xs">Share</button>
          <button className="btn-dark h-8 px-3 py-0 text-xs">Publish</button>
          {user && (
            <div className="flex items-center gap-2 pl-1">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full gradient-blob text-[11px] font-semibold text-white"
                title={user.email}
              >
                {user.name.charAt(0)}
              </span>
              <button
                onClick={handleLogout}
                className="text-xs font-medium text-muted transition hover:text-ink"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* body */}
      <div className="flex min-h-0 flex-1">
        {/* chat panel */}
        <aside className="flex w-[380px] shrink-0 flex-col border-r border-line bg-white">
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i}>
                {m.role === "user" ? (
                  <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-sm bg-ink px-3.5 py-2.5 text-sm text-white">
                    {m.text}
                  </div>
                ) : (
                  <div className="flex gap-2.5">
                    <div className="mt-0.5 h-6 w-6 shrink-0 rounded-lg gradient-blob" />
                    <div className="max-w-[85%]">
                      <div className="rounded-2xl rounded-tl-sm bg-cream px-3.5 py-2.5 text-sm text-ink">
                        {m.text}
                      </div>
                      {m.steps && i === messages.length - 1 && building && (
                        <ul className="mt-2 space-y-1.5">
                          {m.steps.map((s, si) => (
                            <li
                              key={s}
                              className={`flex items-center gap-2 text-xs ${si < visibleSteps ? "text-ink" : "text-muted/50"}`}
                            >
                              {si < visibleSteps ? (
                                <span className="text-emerald-500">✓</span>
                              ) : si === visibleSteps ? (
                                <span className="h-3 w-3 animate-spin rounded-full border-2 border-line border-t-ink" />
                              ) : (
                                <span className="h-3 w-3 rounded-full border border-line" />
                              )}
                              {s}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* input */}
          <div className="border-t border-line p-3">
            <div className="rounded-2xl border border-line bg-cream p-2.5">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                rows={2}
                placeholder={building ? "Building…" : "Ask Lovable to change something…"}
                disabled={building}
                className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-muted disabled:opacity-60"
              />
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-muted">Lovable can edit anything</span>
                <button
                  onClick={send}
                  disabled={building || !input.trim()}
                  aria-label="Send"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-white transition hover:bg-black/80 disabled:opacity-40"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* canvas */}
        <section className="flex min-w-0 flex-1 flex-col bg-[#f3f1ea] p-3">
          <div className="flex min-h-0 flex-1 overflow-hidden rounded-xl border border-line bg-white shadow-sm">
            {tab === "preview" ? (
              <div className="flex h-full w-full justify-center overflow-hidden bg-slate-50">
                <div
                  className="h-full overflow-hidden bg-white transition-all"
                  style={{ width: deviceWidths[device], maxWidth: "100%" }}
                >
                  {building ? (
                    <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                      <div className="h-14 w-14 animate-pulse rounded-2xl gradient-blob" />
                      <div className="text-sm font-medium text-muted">
                        Generating your app…
                      </div>
                    </div>
                  ) : (
                    <GeneratedPreview key={previewKey} prompt={prompt} />
                  )}
                </div>
              </div>
            ) : (
              <CodeView />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function projectName(prompt: string) {
  const base = prompt.replace(/^(a |an |the )/i, "").split(" ").slice(0, 2).join("-").toLowerCase();
  return (base || "my-app").replace(/[^a-z0-9-]/g, "");
}

function DeviceIcon({ device }: { device: Device }) {
  if (device === "desktop")
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="12" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <path d="M8 20h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  if (device === "tablet")
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="3" width="14" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
