export function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function inline(value: string) {
  return value
    .split(/(\[[^\]]+\]\([^)]+\))/g)
    .map((part) => {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!match) return escapeHtml(part);
      const href = match[2] ?? "";
      if (!/^(https?:|mailto:)/.test(href)) return escapeHtml(part);
      return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(match[1] ?? "")}</a>`;
    })
    .join("");
}

export function textToHtml(value: string) {
  return value
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
      if (lines.every((line) => line.startsWith("### "))) {
        return lines.map((line) => `<h3>${inline(line.slice(4))}</h3>`).join("");
      }
      if (lines.every((line) => line.startsWith("## "))) {
        return lines.map((line) => `<h2>${inline(line.slice(3))}</h2>`).join("");
      }
      if (lines.every((line) => line.startsWith("> "))) {
        return `<blockquote><p>${inline(lines.map((line) => line.slice(2)).join(" "))}</p></blockquote>`;
      }
      if (lines.every((line) => line.startsWith("- "))) {
        return `<ul>${lines.map((line) => `<li>${inline(line.slice(2))}</li>`).join("")}</ul>`;
      }
      return `<p>${inline(lines.join(" "))}</p>`;
    })
    .join("");
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || "page";
}
