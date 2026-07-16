"use client";

import { Inter } from "next/font/google";
import GeneratedMetaTags from "@/components/GeneratedTags";
import MetaEditor from "@/components/MetaEditor";
import PreviewSection from "@/components/PreviewSection";
import UrlInpput from "@/components/UrlInput"; // Kept your original spelling
import { useMetaStore } from "@/store/useMetaStore";

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const PANELS = [
  {
    id: "editor",
    title: "Meta Editor",
    Component: MetaEditor,
  },
  {
    id: "source",
    title: "Generated Tags",
    Component: GeneratedMetaTags,
  },
  {
    id: "preview",
    title: "Live Preview",
    Component: PreviewSection,
  },
] as const;

const Home = () => {
  const { metadata } = useMetaStore();

  return (
    <main className={`min-h-screen bg-gray-50 text-gray-900 ${sans.className}`}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header & Input Section */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Website Meta Tag Inspector
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600">
            Pull a page&apos;s metadata, edit it, and see exactly how the link
            renders on Google, Slack, and social media before you ship it.
          </p>

          <div className="mx-auto max-w-2xl">
            <UrlInpput />
          </div>
        </div>

        {/* Empty State */}
        {!metadata && (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
              No page loaded
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Paste a URL in the address bar above to pull its title,
              description, and image.
            </p>
          </div>
        )}

        {/* Main Content — Inspector Panels */}
        {metadata && (
          <div className="flex gap-2 flex-col flex-wrap">
            {PANELS.map(({ id, title, Component }) => (
              <section
                key={id}
                className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 border-b border-gray-100 pb-4">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {title}
                  </h2>
                </div>
                <div className="flex-1">
                  <Component />
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Home;
