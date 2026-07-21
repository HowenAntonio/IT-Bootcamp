import { getPosts, addPost } from "./api.js";
import { validate } from "./validation.js";

const q = new URLSearchParams(location.search);
const s = {
  page: +(q.get("_page") || 1),
  search: q.get("title_like") || "",
  sort: q.get("_sort") || "",
  order: q.get("_order") || "",
};

const tb = posts;
search.value = s.search;

if (s.sort) {
  sort.value = s.sort + "-" + s.order;
}

function sync() {
  const p = new URLSearchParams({ _page: s.page, _limit: 5 });
  if (s.search) {
    p.set("title_like", s.search);
  }

  if (s.sort) {
    p.set("_sort", s.sort);
    p.set("_order", s.order);
  }

  history.replaceState({}, "", location.pathname + "?" + p);
}

async function load() {
  sync();
  page.textContent = "Page " + s.page;
  tb.innerHTML = "";

  (await getPosts(s)).forEach(
    (x) =>
      (tb.innerHTML += `<tr><td>${x.id}</td><td>${x.title}</td><td>${x.body}</td></tr>`),
  );
}

load();

searchBtn.onclick = () => {
  s.search = search.value;
  s.page = 1;
  load();
};

sort.onchange = () => {
  if (!sort.value) {
    s.sort = "";
    s.order = "";
  } else {
    [s.sort, s.order] = sort.value.split("-");
  }
  
  s.page = 1;
  load();
};

prev.onclick = () => {
  if (s.page > 1) {
    s.page--;
    load();
  }
};

next.onclick = () => {
  s.page++;
  load();
};

addBtn.onclick = () => modal.classList.remove("hidden");

const closeBtn = document.getElementById("close");
const modal = document.getElementById("modal");

closeBtn.addEventListener("click", () => {
  resetForm();
  modal.classList.add("hidden");
});

submit.onclick = async () => {
  titleErr.textContent = "";
  bodyErr.textContent = "";

  const e = validate(title.value, body.value);

  if (e.t) titleErr.textContent = e.t;
  if (e.b) bodyErr.textContent = e.b;

  if (Object.keys(e).length) return;

  const r = await addPost({
    title: title.value,
    body: body.value,
    userId: 1,
  });

  result.textContent = JSON.stringify(r, null, 2);

  setTimeout(() => {
    resetForm();
    modal.classList.add("hidden");
  }, 2000);
};

function resetForm() {
  title.value = "";
  body.value = "";

  titleErr.textContent = "";
  bodyErr.textContent = "";

  result.textContent = "";
}
