"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";

interface SystemWalkthroughProps {
  projectTitle: string;
  accentColor: string;
  headline: string;
  subtext: string;
  durationLabel: string;
  highlights: string[];
  videoUrl?: string;
}

function getEmbedUrl(url: string): { type: "iframe" | "video"; src: string } {
  if (url.includes("loom.com/share/")) {
    return {
      type: "iframe",
      src: url.replace("loom.com/share/", "loom.com/embed/"),
    };
  }
  if (url.includes("youtube.com/watch?v=")) {
    const id = new URL(url).searchParams.get("v") || "";
    return {
      type: "iframe",
      src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`,
    };
  }
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1]?.split("?")[0] || "";
    return {
      type: "iframe",
      src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`,
    };
  }
  if (url.includes("loom.com/embed/") || url.includes("youtube.com/embed/")) {
    return { type: "iframe", src: url };
  }
  return { type: "video", src: url };
}

export function SystemWalkthrough({
  projectTitle,
  accentColor,
  headline,
  subtext,
  durationLabel,
  highlights,
  videoUrl,
}: SystemWalkthroughProps) {
  const [active, setActive] = useState(false);
  const embed = videoUrl ? getEmbedUrl(videoUrl) : null;

  return (
    <section className="mt-16 pt-16 border-t border-sf-border">
      <div className="mb-6">
        <p
          className="text-sf-blue mb-2 uppercase tracking-widest"
          style={{
            fontSize: "10px",
            fontFamily: "var(--font-jetbrains, monospace)",
          }}
        >
          System Walkthrough
        </p>
        <h2
          className="text-sf-white mb-2"
          style={{
            fontFamily: "var(--font-cal), Inter, system-ui, sans-serif",
            fontSize: "24px",
          }}
        >
          {headline}
        </h2>
        <p
          className="text-sf-white-dim max-w-2xl"
          style={{ fontSize: "14px", lineHeight: "1.7" }}
        >
          {subtext}
        </p>
      </div>

      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-sf-border bg-sf-black-2">
        {active && embed ? (
          <div className="relative h-full w-full bg-sf-black">
            {embed.type === "iframe" ? (
              <iframe
                src={embed.src}
                title={`${projectTitle} walkthrough`}
                className="h-full w-full border-0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={embed.src}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
            )}
            <button
              type="button"
              onClick={() => setActive(false)}
              aria-label="Close video player"
              className="absolute top-3 right-3 z-10 rounded-full border border-sf-border bg-sf-black/80 p-2 text-sf-white hover:border-sf-blue transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
            {/* Subtle technical grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(79,110,247,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(79,110,247,0.05) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            <div className="relative z-10 flex flex-col items-center gap-4 max-w-md">
              <button
                type="button"
                onClick={() => setActive((prev) => !prev)}
                aria-label={
                  embed
                    ? `Play ${projectTitle} walkthrough video`
                    : `Preview ${projectTitle} walkthrough steps`
                }
                className="group flex h-16 w-16 items-center justify-center rounded-full border border-sf-blue/40 bg-sf-blue/15 text-sf-white transition-all duration-200 hover:scale-105 hover:bg-sf-blue hover:border-sf-blue cursor-pointer"
              >
                <Play size={22} className="ml-0.5 fill-current" />
              </button>

              <div
                className="text-sf-white-faint uppercase tracking-widest"
                style={{
                  fontSize: "10px",
                  fontFamily: "var(--font-jetbrains, monospace)",
                }}
              >
                {durationLabel}
              </div>

              {active && !embed ? (
                <div className="rounded-lg border border-sf-border bg-sf-black/90 px-4 py-3 text-left w-full">
                  <div
                    className="text-sf-blue mb-2 uppercase tracking-wider"
                    style={{
                      fontSize: "10px",
                      fontFamily: "var(--font-jetbrains, monospace)",
                    }}
                  >
                    Walkthrough Sequence Ready
                  </div>
                  <ol className="space-y-1.5 text-xs text-sf-white-dim">
                    {highlights.map((step, index) => (
                      <li key={step} className="flex items-center gap-2">
                        <span
                          className="font-mono text-[10px]"
                          style={{ color: accentColor }}
                        >
                          0{index + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-sf-border bg-sf-black-3 px-2.5 py-1 font-mono text-[10px] text-sf-white-faint"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
