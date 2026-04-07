// app.js — CyberHire Job Board Logic

(function () {
  let activeFilter = "all";
  let searchTerm = "";
  let sortMode = "newest";

  // ── DOM refs ──────────────────────────────────────────────
  const jobGrid      = document.getElementById("jobGrid");
  const searchInput  = document.getElementById("searchInput");
  const clearBtn     = document.getElementById("clearSearch");
  const noResults    = document.getElementById("noResults");
  const sortSelect   = document.getElementById("sortSelect");
  const resultsCount = document.getElementById("results-count");
  const totalJobs    = document.getElementById("total-jobs");

  // ── Helpers ───────────────────────────────────────────────
  function formatDate(dateStr) {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now - d) / (1000 * 60 * 60 * 24));
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";
    if (diff < 7)  return `${diff}d ago`;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  }

  function buildTagHtml(tags) {
    return tags.map(t => `<span class="tag">${t}</span>`).join("");
  }

  function buildCard(job) {
    return `
      <article class="job-card" data-category="${job.category}" data-id="${job.id}">
        <div class="card-top">
          <div class="company-logo">${job.logo}</div>
          <div class="card-meta">
            <span class="job-type ${job.type === 'Internship' ? 'type-intern' : ''}">${job.type}</span>
            ${job.remote ? '<span class="remote-badge">Remote</span>' : ''}
            <span class="posted-date">${formatDate(job.posted)}</span>
          </div>
        </div>
        <h3 class="job-title">${job.title}</h3>
        <div class="company-name">${job.company}</div>
        <div class="job-location">📍 ${job.location}</div>
        <div class="job-exp">🧑‍💻 ${job.experience}</div>
        <p class="job-desc">${job.description}</p>
        <div class="tags">${buildTagHtml(job.tags)}</div>
        <div class="card-footer">
          <span class="salary">${job.salary || "Not disclosed"}</span>
          <a href="${job.applyUrl}" target="_blank" rel="noopener" class="apply-btn">
            Apply Now ↗
          </a>
        </div>
      </article>`;
  }

  // ── Filter + Sort + Render ────────────────────────────────
  function getFiltered() {
    let jobs = [...JOBS];

    // Category filter
    if (activeFilter !== "all") {
      jobs = jobs.filter(j => j.category === activeFilter);
    }

    // Search
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      jobs = jobs.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q) ||
        j.tags.some(t => t.toLowerCase().includes(q)) ||
        j.description.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortMode === "newest") {
      jobs.sort((a, b) => new Date(b.posted) - new Date(a.posted));
    } else if (sortMode === "oldest") {
      jobs.sort((a, b) => new Date(a.posted) - new Date(b.posted));
    } else if (sortMode === "company") {
      jobs.sort((a, b) => a.company.localeCompare(b.company));
    }

    return jobs;
  }

  function render() {
    const jobs = getFiltered();
    resultsCount.textContent = jobs.length;

    if (jobs.length === 0) {
      jobGrid.innerHTML = "";
      noResults.classList.remove("hidden");
    } else {
      noResults.classList.add("hidden");
      jobGrid.innerHTML = jobs.map(buildCard).join("");

      // Animate cards in
      const cards = jobGrid.querySelectorAll(".job-card");
      cards.forEach((card, i) => {
        card.style.animationDelay = `${i * 0.05}s`;
        card.classList.add("card-appear");
      });
    }
  }

  function updateCounts() {
    const categories = ["soc", "vapt", "engineer", "cloud", "grc"];
    document.getElementById("count-all").textContent = JOBS.length;
    categories.forEach(cat => {
      const el = document.getElementById(`count-${cat}`);
      if (el) el.textContent = JOBS.filter(j => j.category === cat).length;
    });
    totalJobs.textContent = JOBS.length;
  }

  // ── Event Listeners ───────────────────────────────────────
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      render();
    });
  });

  searchInput.addEventListener("input", e => {
    searchTerm = e.target.value.trim();
    render();
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchTerm = "";
    render();
  });

  sortSelect.addEventListener("change", e => {
    sortMode = e.target.value;
    render();
  });

  // ── Init ──────────────────────────────────────────────────
  function init() {
    // Set last updated date
    const dates = JOBS.map(j => new Date(j.posted));
    const latest = new Date(Math.max(...dates));
    document.getElementById("last-updated").textContent =
      latest.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

    updateCounts();
    render();

    // Animate total counter
    let count = 0;
    const target = JOBS.length;
    const step = Math.ceil(target / 30);
    const interval = setInterval(() => {
      count = Math.min(count + step, target);
      totalJobs.textContent = count;
      if (count >= target) clearInterval(interval);
    }, 40);
  }

  init();
})();
