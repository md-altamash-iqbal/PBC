function publicImage(value, base) {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value.trim(), new URL(base || "/", window.location.origin));
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

export async function loadProjects(base, signal) {
  const response = await fetch(base + "/api/v1/projects", {
    signal, cache: "no-store", headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error("Project API returned " + response.status);
  const rows = await response.json();
  if (!Array.isArray(rows)) throw new Error("Expected an array of projects");
  return rows.map(row => ({
    ...row,
    category: row.category?.trim() || "Other",
    status: row.status?.trim() || "",
    year: row.completionYear?.trim() || null,
    image: publicImage(row.imageUrl, base),
    highlights: [...new Set((row.highlights || []).filter(Boolean))],
  })).sort((a, b) => b.id - a.id);
}

export function recentCompleted(rows) {
  return rows.filter(item => item.status.toLowerCase() === "completed")
    .sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0) || b.id - a.id)
    .slice(0, 4);
}
