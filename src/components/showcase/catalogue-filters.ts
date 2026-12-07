import { appCategories } from "@/data/app-showcase";

export const collections = ["Agency Six", "Prototype Lab"] as const;
export const filterKey = (label: string) => label.toLowerCase().replaceAll(" & ", "-").replaceAll(" ", "-");

export function catalogueFilters(params: Pick<URLSearchParams, "get">) {
  function option(key: string, options: readonly string[]) {
    const value = filterKey(params.get(key) ?? "");
    return options.map(filterKey).includes(value) ? value : "";
  }
  return {
    q: params.get("q") ?? "",
    category: option("category", appCategories),
    collection: option("collection", collections),
  };
}

export function filterQuery(filters: ReturnType<typeof catalogueFilters>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  return params.size ? `?${params}` : "";
}
