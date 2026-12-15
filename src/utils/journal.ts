import { getCollection } from "astro:content";

/** Articles publiés (hors brouillons), du plus récent au plus ancien */
export async function articlesPublies() {
  const articles = await getCollection("journal", ({ data }) => !data.brouillon);
  return articles.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function dateFr(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(date);
}
