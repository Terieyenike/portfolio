import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">["data"] & { name: string; id: string };

export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection("projects", ({ data }) => data.status === "published");
  return entries.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id))
    .map(({ id, data }) => ({ ...data, id, name: data.title }));
}
