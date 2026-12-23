"use client";

import { RotateCcw, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import { catalogueFilters, collections, filterKey, filterQuery } from "./catalogue-filters";
import { AppCard } from "@/components/showcase/AppCard";
import { ViewSwitch } from "@/components/studio/ViewSwitch";
import { appCategories, type ShowcaseApp } from "@/data/app-showcase";

export function AppGallery({ apps }: { apps: ShowcaseApp[] }) {
  const filters = catalogueFilters(useSearchParams());
  const editing = useRef(false);
  const term = filters.q.trim().toLowerCase();
  const query = filterQuery(filters);
  const results = apps.filter((app) => (
    (!filters.category || filterKey(app.category) === filters.category) &&
    (!filters.collection || filterKey(app.collection) === filters.collection) &&
    [app.title, app.slug, app.description, app.category, app.collection, app.workflow].join(" ").toLowerCase().includes(term)
  ));

  function change(patch: Partial<typeof filters>, replace = false) {
    const url = new URL(window.location.href);
    url.search = filterQuery({ ...catalogueFilters(url.searchParams), ...patch });
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  }

  return (
    <>
      <div className="app-gallery-toolbar">
        <label className="app-gallery-field">
          <span>Search the gallery</span>
          <span className="relative block">
            <Search size={16} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2" />
            <input type="search" value={filters.q} onBlur={() => { editing.current = false; }}
              onChange={(event) => {
                change({ q: event.target.value }, editing.current);
                editing.current = true;
              }} placeholder="Search apps or workflows" className="pl-9" />
          </span>
        </label>
        <label className="app-gallery-field">
          <span>Category</span>
          <select value={filters.category} onChange={(event) => change({ category: event.target.value })}>
            <option value="">All categories</option>
            {appCategories.map((item) => <option key={item} value={filterKey(item)}>{item}</option>)}
          </select>
        </label>
        <label className="app-gallery-field">
          <span>Collection</span>
          <select value={filters.collection} onChange={(event) => change({ collection: event.target.value })}>
            <option value="">Both collections</option>
            {collections.map((item) => <option key={item} value={filterKey(item)}>{item}</option>)}
          </select>
        </label>
      </div>
      <div className="my-5 flex flex-wrap min-h-11 items-center gap-3">
        <p className="text-sm text-[var(--text-secondary)]" role="status">{results.length} of {apps.length} prototypes</p>
        {query && <button type="button" className="flex items-center gap-2 text-sm cursor-pointer underline min-h-11" onClick={() => change({ q: "", category: "", collection: "" })}><RotateCcw size={14} aria-hidden="true" /> Clear filters</button>}
        <ViewSwitch/>
      </div>
      {results.length ? (
        <div className="app-grid" id="app-gallery-results">
          {results.map((app) => <AppCard key={app.slug} app={app} query={query} />)}
        </div>
      ) : (
        <div className="border-y border-[var(--border-primary)] py-8">
          <p>No apps match these filters.</p>
        </div>
      )}
    </>
  );
}
