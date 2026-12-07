import { getCollection } from 'astro:content';
// Só mostra roteiros com data de hoje em diante (os antigos somem sozinhos).
export async function proximosRoteiros() {
  const hoje = new Date(); hoje.setUTCHours(0, 0, 0, 0);
  const todos = await getCollection('roteiros');
  return todos
    .filter((r) => (r.data.dataFim ?? r.data.data) >= hoje)
    .sort((a, b) => a.data.data.getTime() - b.data.data.getTime());
}
