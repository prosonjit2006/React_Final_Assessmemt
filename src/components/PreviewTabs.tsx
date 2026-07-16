"use client";

import { useMetaStore } from "@/store/useMetaStore";
import React from "react";

const tabs = [
  { id: "facebook", label: "Facebook" },
  { id: "twitter", label: "Twitter" },
  { id: "discord", label: "Discord" },
  { id: "instagram", label: "Instagram" },
] as const;

const PreviewTabs = () => {
  const activeTab = useMetaStore((state) => state.activeTab);
  const setActiveTab = useMetaStore((state) => state.setActiveTab);

  return (
    <div className="flex flex-wrap gap-6 border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`
            -mb-px border-b-2 pb-2 text-sm font-medium transition-colors
            ${
              activeTab === tab.id
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-800"
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default PreviewTabs;
