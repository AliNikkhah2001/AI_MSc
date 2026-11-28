(async function () {
  const root = document.getElementById("semesters");
  if (!root) return;

  function courseCard(course) {
    const article = document.createElement("article");
    const h2 = document.createElement("h2");
    h2.textContent = course.title;
    const p = document.createElement("p");
    p.textContent = course.summary || "";
    const links = document.createElement("p");
    links.style.margin = "0";
    const home = document.createElement("a");
    home.href = course.pages;
    home.textContent = "Open course site";
    links.appendChild(home);
    for (const s of course.sections || []) {
      links.appendChild(document.createTextNode(" · "));
      const a = document.createElement("a");
      a.href = s.href;
      a.textContent = s.label;
      links.appendChild(a);
    }
    article.append(h2, p, links);
    return article;
  }

  try {
    const res = await fetch("data/catalog.json", { cache: "no-store" });
    if (!res.ok) throw new Error("degree catalog " + res.status);
    const degree = await res.json();
    root.replaceChildren();

    for (const sem of degree.semesters || []) {
      const block = document.createElement("section");
      block.className = "semester";

      const h2 = document.createElement("h2");
      const semLink = document.createElement("a");
      semLink.href = sem.pages;
      semLink.textContent = sem.title;
      h2.appendChild(semLink);
      block.appendChild(h2);

      const meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = (sem.term || "") + (sem.summary ? " — " + sem.summary : "");
      block.appendChild(meta);

      const grid = document.createElement("div");
      grid.className = "grid";
      grid.innerHTML = '<p class="note">Loading courses…</p>';
      block.appendChild(grid);
      root.appendChild(block);

      if (!sem.catalog) {
        grid.replaceChildren();
        const note = document.createElement("p");
        note.className = "note";
        note.textContent = "No course catalog URL for this semester.";
        grid.appendChild(note);
        continue;
      }

      try {
        const cRes = await fetch(sem.catalog, { cache: "no-store" });
        if (!cRes.ok) throw new Error("semester catalog " + cRes.status);
        const catalog = await cRes.json();
        grid.replaceChildren();
        for (const course of catalog.courses || []) {
          grid.appendChild(courseCard(course));
        }
      } catch (err) {
        grid.replaceChildren();
        const note = document.createElement("p");
        note.className = "note";
        note.textContent = "Could not load courses for " + sem.title + ".";
        grid.appendChild(note);
        console.error(err);
      }
    }
  } catch (err) {
    root.innerHTML = "";
    const p = document.createElement("p");
    p.className = "note";
    p.textContent = "Could not load the degree catalog.";
    root.appendChild(p);
    console.error(err);
  }
})();
