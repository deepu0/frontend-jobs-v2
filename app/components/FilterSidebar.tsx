"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { LOCATIONS, EXPERIENCE_LEVELS, JOB_TYPES } from "@/lib/mock-data";
import { SlidersHorizontal, X } from "lucide-react";

export default function FilterSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentLocation = searchParams.get("location") || "";
  const currentExperience = searchParams.get("experience") || "";
  const currentJobType = searchParams.get("jobType") || "";
  const currentRemote = searchParams.get("remote") === "true";
  const currentSkill = searchParams.get("skill") || "";

  const hasFilters = currentLocation || currentExperience || currentJobType || currentRemote || currentSkill;

  function updateFilter(key: string, value: string | boolean) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "" || value === false) {
      params.delete(key);
    } else {
      params.set(key, String(value));
    }
    router.push(`/jobs?${params.toString()}`);
  }

  function clearFilters() {
    const params = new URLSearchParams();
    const q = searchParams.get("q");
    if (q) params.set("q", q);
    router.push(`/jobs?${params.toString()}`);
  }

  const skills = [
    { label: "React", value: "react" },
    { label: "Angular", value: "angular" },
    { label: "Vue.js", value: "vue" },
    { label: "TypeScript", value: "typescript" },
    { label: "JavaScript", value: "javascript" },
    { label: "Next.js", value: "nextjs" },
    { label: "React Native", value: "react-native" },
  ];

  return (
    <div className="bg-white border border-border rounded-xl p-5">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <h3 className="font-semibold text-foreground text-sm">Filters</h3>
        </div>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-primary hover:text-primary/80 font-medium flex items-center gap-1"
          >
            <X className="h-3 w-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Remote toggle */}
      <div className="filter-section">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={currentRemote}
            onChange={(e) => updateFilter("remote", e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
          />
          <span className="text-sm font-medium text-foreground">Remote only</span>
        </label>
      </div>

      {/* Skills */}
      <div className="filter-section">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Technology
        </h4>
        <div className="space-y-2">
          {skills.map((skill) => (
            <button
              key={skill.value}
              onClick={() =>
                updateFilter("skill", currentSkill === skill.value ? "" : skill.value)
              }
              className={`block w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                currentSkill === skill.value
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {skill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="filter-section">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Location
        </h4>
        <div className="space-y-2">
          {LOCATIONS.map((loc) => (
            <button
              key={loc}
              onClick={() =>
                updateFilter(
                  loc === "Remote" ? "remote" : "location",
                  loc === "Remote"
                    ? !currentRemote
                    : currentLocation === loc.toLowerCase()
                    ? ""
                    : loc.toLowerCase()
                )
              }
              className={`block w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                (loc === "Remote" && currentRemote) ||
                (loc !== "Remote" && currentLocation === loc.toLowerCase())
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {loc}
            </button>
          ))}
        </div>
      </div>

      {/* Experience Level */}
      <div className="filter-section">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Experience
        </h4>
        <div className="space-y-2">
          {EXPERIENCE_LEVELS.map((level) => (
            <button
              key={level}
              onClick={() =>
                updateFilter("experience", currentExperience === level ? "" : level)
              }
              className={`block w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                currentExperience === level
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Job Type */}
      <div className="filter-section">
        <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Job Type
        </h4>
        <div className="space-y-2">
          {JOB_TYPES.map((type) => (
            <button
              key={type}
              onClick={() =>
                updateFilter("jobType", currentJobType === type ? "" : type)
              }
              className={`block w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                currentJobType === type
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
