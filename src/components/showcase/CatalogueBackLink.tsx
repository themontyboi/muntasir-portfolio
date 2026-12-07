"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { catalogueFilters, filterQuery } from "./catalogue-filters";

export function CatalogueBackLink() {
  const query = filterQuery(catalogueFilters(useSearchParams()));
  return <Link href={`/apps${query}#app-gallery`} className="case-back-link"><ArrowLeft size={16} aria-hidden="true" /> Back to catalogue</Link>;
}
