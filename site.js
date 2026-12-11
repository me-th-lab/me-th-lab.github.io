/* Builds the page from lab-info.js. You don't need to edit this file. */
(function () {
  if (typeof LAB === "undefined") {
    var box = document.getElementById("edit-error");
    box.hidden = false;
    box.textContent = "The page couldn't read lab-info.js. The last edit there probably has a missing comma or quote mark. Open lab-info.js, check the lines you changed, or use the History button on GitHub to go back to the previous version.";
    return;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(id) { return document.getElementById(id); }
  var PLACEHOLDER = "images/people/placeholder.svg";

  // Simple text fields
  document.querySelectorAll("[data-lab]").forEach(function (node) {
    node.textContent = LAB[node.getAttribute("data-lab")] || "";
  });
  if (LAB.logo) {
    var src = "images/" + LAB.logo;
    document.querySelector(".brand").insertAdjacentHTML("afterbegin", '<img src="' + esc(src) + '" alt="" onerror="this.remove()">');
  }
  if (LAB.name) document.title = LAB.name + " | UCLA Geography";

  // Research topics
  var fo = el("focus");
  if (fo) fo.innerHTML = (LAB.researchFocus || []).map(function (f) {
    return "<li><strong>" + esc(f.title) + "</strong><span>" + esc(f.text) + "</span></li>";
  }).join("");
  el("topics").innerHTML = (LAB.researchTopics || []).map(function (t) {
    return "<li>" + esc(t) + "</li>";
  }).join("");

  // How we work
  var tl = el("tool-list");
  if (tl) tl.innerHTML = (LAB.tools || []).map(function (t) {
    return '<div class="tool"><h3>' + esc(t.name) + "</h3><p>" + esc(t.text) + "</p></div>";
  }).join("");

  // Current members
  el("members").innerHTML = (LAB.members || []).map(function (m) {
    var photo = m.photo ? "images/people/" + m.photo : PLACEHOLDER;
    var links = [];
    if (m.email) links.push('<a href="mailto:' + esc(m.email) + '">Email</a>');
    if (m.scholar) links.push('<a href="' + esc(m.scholar) + '" target="_blank" rel="noopener">Google Scholar</a>');
    if (m.github) links.push('<a href="' + esc(m.github) + '" target="_blank" rel="noopener">GitHub</a>');
    if (m.website) links.push('<a href="' + esc(m.website) + '" target="_blank" rel="noopener">Website</a>');
    return '<article class="person">' +
      '<img src="' + esc(photo) + '" alt="' + esc(m.name) + '" onerror="this.onerror=null;this.src=\'' + PLACEHOLDER + '\'">' +
      "<div><h3>" + esc(m.name) + "</h3>" +
      '<p class="role">' + esc(m.role) + "</p>" +
      "<p>" + (m.bio ? esc(m.bio) : '<span class="soon">Bio coming soon.</span>') + "</p>" +
      (links.length ? '<p class="links">' + links.join(" · ") + "</p>" : "") +
      "</div></article>";
  }).join("");

  // Former members
  el("former").innerHTML = (LAB.formerMembers || []).map(function (m) {
    var bits = [esc(m.role)];
    if (m.nowAt) bits.push("Now: " + esc(m.nowAt));
    if (m.scholar) bits.push('<a href="' + esc(m.scholar) + '" target="_blank" rel="noopener">Google Scholar</a>');
    var photo = m.photo ? "images/people/" + m.photo : PLACEHOLDER;
    return '<li><img src="' + esc(photo) + '" alt="' + esc(m.name) + '" onerror="this.onerror=null;this.src=\'' + PLACEHOLDER + '\'">' +
      "<div><strong>" + esc(m.name) + "</strong><span>" + bits.join(" · ") + "</span></div></li>";
  }).join("");

  // Data sets
  el("datasets").innerHTML = (LAB.dataSets || []).map(function (d) {
    return '<article class="card">' +
      (d.image ? '<img src="images/' + esc(d.image) + '" alt="" onerror="this.remove()">' : "") +
      '<div class="body"><h3>' + esc(d.name) + "</h3><p>" + esc(d.description) + "</p>" +
      (d.link ? '<a class="btn" href="' + esc(d.link) + '" target="_blank" rel="noopener">' + esc(d.buttonText || "View data") + "</a>" : "") +
      "</div></article>";
  }).join("");

  // Publications
  function pubHTML(p) {
    return "<li><span class=\"pub-authors\">" + esc(p.authors) + "</span> (" + esc(p.year) + "). " +
      (p.link ? '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(p.title) + "</a>" : esc(p.title)) +
      ". <em>" + esc(p.journal) + "</em></li>";
  }
  var featured = LAB.featuredPublications || [];
  var fl = el("pubs-featured");
  if (fl) fl.innerHTML = featured.map(pubHTML).join("");
  var normDoi = function (d) { return String(d || "").toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, ""); };
  var seen = {};
  featured.forEach(function (p) { if (p.link) seen[normDoi(p.link)] = 1; });

  var auto = LAB.autoPublications || {};
  var ids = (LAB.members || []).map(function (m) { return (m.openalex || "").trim(); }).filter(Boolean);
  var al = el("pubs-auto");
  if (al && ids.length) {
    var since = auto.since || 2020, max = auto.max || 25;
    var url = "https://api.openalex.org/works?filter=author.id:" + ids.join("|") +
      ",publication_year:>" + (since - 1) + "&sort=publication_date:desc&per-page=100" +
      "&select=id,doi,title,publication_year,primary_location,authorships,type";
    var key = "labpubs:" + url, cached = null;
    try { cached = JSON.parse(localStorage.getItem(key)); } catch (e) {}
    var render = function (works) {
      var idset = {}; ids.forEach(function (i) { idset[i.toUpperCase()] = 1; });
      var out = [];
      works.forEach(function (w) {
        var first = (w.authorships || []).filter(function (a) { return a.author_position === "first"; })[0];
        if (!first || !first.author || !first.author.id) return;
        if (!idset[first.author.id.split("/").pop().toUpperCase()]) return;
        if (w.type && !/article|review|letter|preprint/.test(w.type)) return;
        var d = normDoi(w.doi);
        var tkey = String(w.title || "").toLowerCase().replace(/[^a-z0-9]/g, "");
        if ((d && seen[d]) || seen[tkey]) return;
        if (d) seen[d] = 1; seen[tkey] = 1;
        var names = (w.authorships || []).map(function (a) { return a.author && a.author.display_name; }).filter(Boolean);
        out.push({
          authors: names.length > 6 ? names.slice(0, 6).join(", ") + ", et al." : names.join(", "),
          year: w.publication_year, title: w.title,
          journal: (w.primary_location && w.primary_location.source && w.primary_location.source.display_name) || "",
          link: w.doi || (w.primary_location && w.primary_location.landing_page_url) || ""
        });
      });
      out = out.slice(0, max);
      if (out.length) { al.innerHTML = out.map(pubHTML).join(""); el("pubs-auto-wrap").hidden = false; }
    };
    if (cached && Date.now() - cached.t < 864e5) render(cached.r);
    else fetch(url).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      var r = j.results || [];
      try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), r: r })); } catch (e) {}
      render(r);
    }).catch(function () { if (cached) render(cached.r); });
  }

  // Funding & partners
  var pg = el("partners");
  if (pg) {
    var ps = LAB.partners || [];
    pg.innerHTML = ps.length ? ps.map(function (p) {
      var img = '<img src="images/partners/' + esc(p.logo) + '" alt="' + esc(p.name) + '" title="' + esc(p.name) + '" onerror="this.outerHTML=\'<span>' + esc(p.name) + '</span>\'">';
      return '<div class="partner">' + (p.link ? '<a href="' + esc(p.link) + '" target="_blank" rel="noopener">' + img + "</a>" : img) + "</div>";
    }).join("") : '<p class="soon">Partner and funder logos coming soon.</p>';
  }

  // Contact button
  if (LAB.contactEmail) el("contact-btn").href = "mailto:" + LAB.contactEmail;
  else el("contact-btn").remove();
})();
