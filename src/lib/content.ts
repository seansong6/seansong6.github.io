import { getCollection } from 'astro:content';

// Drafts show in `npm run dev` (with a banner) and never in a production build.
const showDrafts = import.meta.env.DEV;

export async function getProjects() {
  const all = await getCollection('projects', (e) => showDrafts || !e.data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getPosts() {
  const all = await getCollection('blog', (e) => showDrafts || !e.data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
