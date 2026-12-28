const text = value => typeof value === "string" ? value.trim() : "";

export async function fetchServices(base, signal) {
  const response = await fetch(base + "/api/v1/services", {
    signal, cache: "no-store", headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error("Service request failed: " + response.status);
  const rows = await response.json();
  if (!Array.isArray(rows)) throw new Error("Expected a list of services");
  return rows.map(row => {
    const slug = text(row.slug);
    const title = text(row.title);
    if (!slug || !title || row.id == null) throw new Error("Incomplete service");
    const details = text(row.details);
    const shortDesc = text(row.shortDesc);
    const items = Array.isArray(row.deliverables) ? row.deliverables : [];
    return {
      id: row.id, slug, title,
      path: "/services#" + encodeURIComponent(slug),
      iconName: text(row.iconName),
      shortDesc: shortDesc || details,
      details: details || shortDesc,
      deliverables: [...new Set(items.map(text).filter(Boolean))],
    };
  }).sort((a, b) => b.id - a.id);
}
