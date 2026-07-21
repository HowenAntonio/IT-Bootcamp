const BASE = "https://jsonplaceholder.typicode.com/posts";
export async function getPosts(s) {
  const p = new URLSearchParams({ _page: s.page, _limit: 5 });
  if (s.search) p.set("title_like", s.search);
  if (s.sort) {
    p.set("_sort", s.sort);
    p.set("_order", s.order);
  }
  return fetch(BASE + "?" + p).then((r) => r.json());
}
export async function addPost(d) {
  return fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(d),
  }).then((r) => r.json());
}
