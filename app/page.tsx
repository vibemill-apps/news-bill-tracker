"use client";

import { useState } from "react";
import { article, ArticleSection } from "../lib/data";
import PullQuote from "../lib/components/PullQuote";
import StatPanel from "../lib/components/StatPanel";
import ImagePlaceholder from "../lib/components/ImagePlaceholder";

export default function HomePage() {
  const [showMethodology, setShowMethodology] = useState(false);
  const [saved, setSaved] = useState(false);

  const renderSection = (section: ArticleSection, idx: number) => {
    switch (section.type) {
      case "paragraph":
        return (
          <p
            key={idx}
            className="text-base leading-relaxed mb-5 text-gray-800 font-serif"
            dangerouslySetInnerHTML={{ __html: section.content ?? "" }}
          />
        );
      case "pullquote":
        return (
          <PullQuote
            key={idx}
            text={section.content}
            attribution={section.attribution || ""}
          />
        );
      case "stat":
        return (
          <div key={idx} className="my-6 flex justify-start">
            <span
              role="button"
              tabIndex={0}
              onClick={() => setShowMethodology((v) => !v)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setShowMethodology((v) => !v);
              }}
              className="cursor-help"
              title="Click for methodology"
            >
              <StatPanel value={section.statValue || ""} label={section.statLabel || ""} />
            </span>
          </div>
        );
      case "image":
        return <ImagePlaceholder key={idx} caption={section.caption || ""} />;
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-[700px] px-4 py-12 md:py-16">
        {/* Header */}
        <header className="mb-10 border-b border-gray-200 pb-6">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight mb-4">
            {article.headline}
          </h1>
          <p className="text-xl md:text-2xl font-sans text-gray-600 leading-snug mb-4">
            {article.subhead}
          </p>
          <div className="flex items-center justify-between text-sm text-gray-500 font-sans">
            <span>
              {article.byline} — {article.date}
            </span>
            <div className="flex gap-3">
              <button
                onClick={() => setSaved(!saved)}
                className={`text-sm px-3 py-1 rounded border transition-colors ${
                  saved
                    ? "bg-amber-100 border-amber-300 text-amber-800"
                    : "border-gray-300 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {saved ? "✓ Saved" : "Save for later"}
              </button>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: article.headline,
                      text: article.subhead,
                      url: article.sourceUrl,
                    });
                  } else {
                    navigator.clipboard.writeText(article.sourceUrl);
                    alert("Link copied to clipboard");
                  }
                }}
                className="text-sm px-3 py-1 rounded border border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                Share
              </button>
            </div>
          </div>
        </header>

        {/* Body */}
        <div className="space-y-2">
          {article.sections.map((section, idx) => renderSection(section, idx))}
        </div>

        {/* Methodology toggle */}
        {showMethodology && (
          <div className="mt-8 p-4 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-600 font-sans">
            <p className="font-semibold mb-1">Methodology</p>
            <p>
              Figures sourced from the Congressional Budget Office, publisher sales data, and NPR reporting. Pull quotes are from the referenced interviews and public statements. All data as of June 5, 2026.
            </p>
          </div>
        )}

        {/* Source link */}
        <footer className="mt-10 pt-6 border-t border-gray-200 text-xs text-gray-400 font-sans">
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            Original source: NPR Up First Newsletter
          </a>
        </footer>
      </article>
    </main>
  );
}
// hmm
// tweak
