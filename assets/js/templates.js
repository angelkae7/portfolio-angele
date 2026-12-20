/* Shared markup builders. Used in the browser by main.js and at build time by scripts/prerender.mjs,
   so the page is complete in HTML before any script runs. */
(function (root) {
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function experienceRow(item, lang, i) {
    return `
      <li class="exp-row" data-reveal style="--i:${i}">
        <div class="exp-who">
          <img class="exp-logo" src="${item.logo}" alt="" width="48" height="48" loading="lazy" />
          <div>
            <h3>${esc(item.company)}</h3>
            <p class="label">${esc(item.role[lang])}</p>
          </div>
        </div>
        <p class="exp-what">${esc(item.description[lang])}</p>
        <div class="exp-meta">
          <p class="label exp-period">${esc(item.period[lang])}</p>
          <p class="label muted">${item.tags[lang].map(esc).join(", ")}</p>
        </div>
      </li>`;
  }

  function timelineItem(item, lang, i) {
    return `
      <li class="tl-item" data-reveal style="--i:${i}">
        <p class="tl-when">${esc(item.period[lang])}</p>
        <h3>${esc(item.company)}</h3>
        <p class="tl-role">${esc(item.role[lang])}</p>
      </li>`;
  }

  function workCard(project, lang, i) {
    const id = project.featured ? "" : ` id="experimentations"`;
    return `
      <li class="work" style="--i:${i}"${id}>
        <a class="work-link" href="projet.html?slug=${project.slug}" data-peek="${project.card || project.image}">
          <span class="work-num">${String(i + 1).padStart(3, "0")}</span>
          <span class="work-title">${esc(project.title[lang]).replace(/-/g, "\u2011")}</span>
          <span class="work-meta">${esc(project.category[lang])}, ${esc(project.client[lang])}</span>
          <span class="work-desc">${esc(project.description[lang])}</span>
        </a>
      </li>`;
  }

  function indexRow(project, lang, i, labels) {
    const lead = i === 0 ? " index-row--lead" : "";
    const id = project.featured ? "" : ` id="experimentations"`;
    return `
      <li class="index-row${lead}" data-reveal style="--i:${i}"${id}>
        <a class="index-link" href="projet.html?slug=${project.slug}">
          <span class="index-thumb"><img src="${project.image}" alt="" loading="lazy" /></span>
          <span class="index-name"><span class="index-title">${esc(project.title[lang])}</span><span class="index-desc">${esc(project.description[lang])}</span></span>
          <span class="index-cell"><span class="visually-hidden">${esc(labels.type)} : </span>${esc(project.category[lang])}</span>
          <span class="index-cell"><span class="visually-hidden">${esc(labels.for)} : </span>${esc(project.client[lang])}</span>
          <span class="index-cell index-tools muted"><span class="visually-hidden">${esc(labels.tools)} : </span>${project.tags[lang].slice(0, 3).map(esc).join(", ")}</span>
        </a>
      </li>`;
  }

  function toolGroup(group, i) {
    return `
      <div class="tool-group" data-reveal style="--i:${i}">
        <h3>${esc(group.label)}</h3>
        <p>${group.items.map(esc).join(", ")}</p>
      </div>`;
  }

  root.PortfolioTemplates = { esc, experienceRow, timelineItem, workCard, indexRow, toolGroup };
})(typeof window !== "undefined" ? window : globalThis);
