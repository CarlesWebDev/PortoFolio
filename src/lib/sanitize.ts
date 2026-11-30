/**
 * Security helpers for rendering CMS-supplied URLs and HTML safely.
 */

const ALLOWED_TAGS = new Set(["P", "BR", "STRONG", "B", "EM", "I", "A", "UL", "OL", "LI"]);
const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

export function isSafeUrl(raw?: string | null): boolean {
  if (!raw) return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;
  try {
    const parsed = new URL(trimmed);
    return SAFE_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

export function sanitizeHtml(dirty: string): string {
  if (typeof window === "undefined" || typeof DOMParser === "undefined") {
    return dirty.replace(/<[^>]*>/g, "");
  }

  const doc = new DOMParser().parseFromString(dirty, "text/html");
  const hrefMap = new WeakMap<Element, string>();

  for (const a of Array.from(doc.body.querySelectorAll("a"))) {
    const href = a.getAttribute("href");
    if (href) hrefMap.set(a, href);
  }

  const cleanNode = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child as HTMLElement;
        if (!ALLOWED_TAGS.has(el.tagName)) {
          node.replaceChild(doc.createTextNode(el.textContent ?? ""), el);
          continue;
        }

        const savedHref = el.tagName === "A" ? hrefMap.get(el) : undefined;
        for (const attr of Array.from(el.attributes)) {
          el.removeAttribute(attr.name);
        }

        if (el.tagName === "A" && isSafeUrl(savedHref)) {
          const safeHref = savedHref!.trim();
          el.setAttribute("href", safeHref);
          if (safeHref.startsWith("http")) {
            el.setAttribute("target", "_blank");
            el.setAttribute("rel", "noopener noreferrer");
          }
        }

        cleanNode(el);
      } else if (child.nodeType !== Node.TEXT_NODE) {
        node.removeChild(child);
      }
    }
  };

  cleanNode(doc.body);
  return doc.body.innerHTML;
}
