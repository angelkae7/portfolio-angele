const experienceList = document.querySelector("#experience-list");
const featuredProjects = document.querySelector("#featured-projects");
const experimentalProjects = document.querySelector("#experimental-projects");

function renderTags(tags) {
  return tags.map(tag => `<span>${tag}</span>`).join("");
}

function renderExperiences() {
  const lang = getLang();
  experienceList.innerHTML = portfolioData.experiences.map((item, index) => `
    <article class="experience-item reveal" style="--delay:${index * 80}ms">
      <div class="experience-logo"><img src="${item.logo}" alt="${item.company}" /></div>
      <div class="experience-main">
        <div class="experience-head">
          <div>
            <h3>${item.company}</h3>
            <p>${item.role[lang]}</p>
          </div>
          <span class="experience-period">${item.period[lang]}</span>
        </div>
        <p class="experience-description">${item.description[lang]}</p>
        <div class="tag-list">${renderTags(item.tags[lang])}</div>
      </div>
    </article>
  `).join("");
}

function projectVisual(project) {
  if (project.image) {
    return `<span class="project-visual" aria-hidden="true"><img class="project-visual-image" src="${project.image}" alt="" /></span>`;
  }
  return `
    <span class="project-visual" aria-hidden="true">
      <span class="visual-grid"></span>
      <span class="visual-orb"></span>
    </span>
  `;
}

function projectCard(project, index) {
  const lang = getLang();
  return `
    <a class="project-card accent-${project.accent} reveal" href="projet.html?slug=${project.slug}" style="--delay:${index * 70}ms">
      <span class="project-meta">${project.category[lang]} <b>•</b> ${project.client[lang]}</span>
      ${projectVisual(project)}
      <span class="project-content">
        <strong>${project.title[lang]}</strong>
        <span>${project.description[lang]}</span>
      </span>
      <span class="project-footer">
        <span class="tag-list">${renderTags(project.tags[lang])}</span>
        <span class="project-arrow">↗</span>
      </span>
    </a>
  `;
}

function projectListItem(project, index) {
  const lang = getLang();
  return `
    <a class="experimental-item reveal" href="projet.html?slug=${project.slug}" style="--delay:${index * 70}ms">
      <span class="experimental-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="experimental-main">
        <strong>${project.title[lang]}</strong>
        <span>${project.description[lang]}</span>
      </span>
      <span class="experimental-meta">
        <span>${project.tags[lang].join(" · ")}</span>
        <span class="project-arrow">↗</span>
      </span>
    </a>
  `;
}

function renderProjects() {
  const featured = portfolioData.projects.filter(project => project.featured);
  const experimental = portfolioData.projects.filter(project => !project.featured);
  featuredProjects.innerHTML = featured.map((p, i) => projectCard(p, i)).join("");
  experimentalProjects.innerHTML = experimental.map((p, i) => projectListItem(p, i)).join("");
}

function renderSkillsMarquee() {
  const groups = translations[getLang()].skillGroups;
  const flat = groups.flatMap(group => [group.label, ...group.items]);
  const mid = Math.ceil(flat.length / 2);
  const topWords = flat.slice(0, mid);
  const bottomWords = flat.slice(mid);
  const buildTrack = words => words.concat(words).map(word => `<span>${word}</span>`).join("");

  document.querySelectorAll(".skills-marquee:not(.skills-marquee-reverse) .skills-marquee-track").forEach(track => {
    track.innerHTML = buildTrack(topWords);
  });
  document.querySelectorAll(".skills-marquee-reverse .skills-marquee-track").forEach(track => {
    track.innerHTML = buildTrack(bottomWords);
  });

  const srList = document.querySelector(".skills-sr-list");
  if (srList) srList.innerHTML = flat.map(word => `<li>${word}</li>`).join("");
}

function setupHighlightHop() {
  const container = document.querySelector(".about-copy");
  if (!container) return;
  container.addEventListener("mouseover", event => {
    const word = event.target.closest("strong");
    if (!word || word.classList.contains("is-hopping")) return;
    word.classList.add("is-hopping");
    setTimeout(() => word.classList.remove("is-hopping"), 2500);
  });
}

function setupReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function renderAll() {
  renderExperiences();
  renderProjects();
  renderSkillsMarquee();
  setupReveal();
}

applyStaticTranslations();
renderAll();
setupHighlightHop();
setupLangToggle(renderAll);
document.querySelector("#year").textContent = new Date().getFullYear();
