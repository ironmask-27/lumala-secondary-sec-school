/**
 * LUMALA SECONDARY SCHOOL - CENTRALIZED CONFIGURATION & INTERACTIVITY
 * Vanilla JavaScript (ES6+)
 */

const SCHOOL_CONFIG = {
  name: "Lumala Secondary School",
  motto: "[INSERT OFFICIAL SCHOOL MOTTO]",
  nectaCentre: "S3280",
  ownership: "Government",
  location: "Ilemela Ward, Ilemela Municipal Council, Mwanza Region, Tanzania",

  stats: {
    totalStudents: "[INSERT VERIFIED TOTAL NUMBER OF STUDENTS]",
    totalClassrooms: "[INSERT VERIFIED TOTAL NUMBER OF CLASSROOMS]"
  },

  contact: {
    telephoneLocal: "0786818805",
    telephoneIntl: "+255 786 818 805",
    email: "[INSERT VERIFIED SCHOOL EMAIL]",
    postalAddress: "[INSERT VERIFIED P.O. BOX]"
  },

  academics: {
    csee: {
      year: "[INSERT VERIFIED YEAR]",
      totalCandidates: null,
      divisions: {
        "Div I": null,
        "Div II": null,
        "Div III": null,
        "Div IV": null,
        "Div 0": null
      },
      passRate: "[INSERT VERIFIED PASS RATE]",
      gpa: "[INSERT VERIFIED GPA]",
      summary:
        "Official CSEE (Form Four) results for NECTA Centre S3280 can be verified on the NECTA results portal. Update SCHOOL_CONFIG.academics.csee in js/script.js with verified figures."
    },
    ftna: {
      year: "[INSERT VERIFIED YEAR]",
      totalCandidates: null,
      divisions: {
        "Div I": null,
        "Div II": null,
        "Div III": null,
        "Div IV": null,
        "Div 0": null
      },
      passRate: "[INSERT VERIFIED PASS RATE]",
      gpa: "[INSERT VERIFIED GPA]",
      summary:
        "Official FTNA (Form Two) assessment results for NECTA Centre S3280 can be verified on the NECTA results portal. Update SCHOOL_CONFIG.academics.ftna in js/script.js with verified figures."
    }
  },

  gallery: [
    {
      src: "images/gallery-1.jpg",
      alt: "Lumala Secondary School students gathered on campus",
      title: "Student Assembly",
      category: "Campus Life"
    },
    {
      src: "images/gallery-2.jpg",
      alt: "Teacher addressing Lumala Secondary School students",
      title: "Academic Guidance",
      category: "Teachers & Students"
    },
    {
      src: "images/gallery-3.jpg",
      alt: "Students engaging with learning materials on campus",
      title: "Learning Activities",
      category: "Academics"
    },
    {
      src: "images/gallery-4.jpg",
      alt: "Lumala Secondary School students in school uniform",
      title: "School Uniform",
      category: "Students"
    },
    {
      src: "images/gallery-5.jpg",
      alt: "Progression pathways chart at Lumala Secondary School",
      title: "Progression Pathways",
      category: "Academic Planning"
    },
    {
      src: "images/gallery-6.jpg",
      alt: "Classroom building at Lumala Secondary School",
      title: "School Buildings",
      category: "Facilities"
    }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  populateSchoolData();
  renderGallery();
  initNavigation();
  initLightbox();
  initBackToTop();
});

function populateSchoolData() {
  const mottoEl = document.getElementById("school-motto");
  const studentsEl = document.getElementById("stat-students");
  const classroomsEl = document.getElementById("stat-classrooms");
  const emailEl = document.getElementById("contact-email");
  const postalEl = document.getElementById("contact-postal");

  if (mottoEl) mottoEl.textContent = SCHOOL_CONFIG.motto;
  if (studentsEl) studentsEl.textContent = SCHOOL_CONFIG.stats.totalStudents;
  if (classroomsEl) classroomsEl.textContent = SCHOOL_CONFIG.stats.totalClassrooms;
  if (postalEl) postalEl.textContent = SCHOOL_CONFIG.contact.postalAddress;

  if (emailEl) {
    emailEl.textContent = SCHOOL_CONFIG.contact.email;
    if (SCHOOL_CONFIG.contact.email.includes("@")) {
      emailEl.href = `mailto:${SCHOOL_CONFIG.contact.email}`;
    } else {
      emailEl.removeAttribute("href");
    }
  }
}

function renderExamDashboard(prefix, data) {
  const yearEl = document.getElementById(`${prefix}-year`);
  const metricsEl = document.getElementById(`${prefix}-metrics`);
  const chartEl = document.getElementById(`${prefix}-chart`);
  const summaryEl = document.getElementById(`${prefix}-summary`);

  if (yearEl) yearEl.textContent = `Year: ${data.year}`;
  if (summaryEl) summaryEl.textContent = data.summary;

  if (metricsEl) {
    const candidatesDisplay = data.totalCandidates !== null ? data.totalCandidates : "Pending";
    metricsEl.innerHTML = `
      <div class="metric-box">
        <span>Candidates</span>
        <strong>${candidatesDisplay}</strong>
      </div>
      <div class="metric-box">
        <span>Pass Rate</span>
        <strong>${data.passRate}</strong>
      </div>
    `;
  }

  if (chartEl) {
    const entries = Object.entries(data.divisions);
    const numericValues = entries.map(([, val]) => (typeof val === "number" ? val : 0));
    const total = numericValues.reduce((sum, v) => sum + v, 0);

    chartEl.innerHTML = entries
      .map(([label, val], index) => {
        const isNumber = typeof val === "number";
        const pct = isNumber && total > 0 ? Math.round((val / total) * 100) : 0;
        const displayVal = isNumber ? `${val} (${pct}%)` : "—";
        const barClass = index === 0 ? "chart-bar-fill gold" : "chart-bar-fill";
        return `
          <div class="chart-row">
            <span class="chart-label">${label}</span>
            <div class="chart-bar-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
              <div class="${barClass}" style="width: ${pct}%"></div>
            </div>
            <span class="chart-value">${displayVal}</span>
          </div>
        `;
      })
      .join("");
  }
}

let currentGalleryIndex = 0;

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  grid.innerHTML = SCHOOL_CONFIG.gallery
    .map(
      (item, index) => `
      <article class="gallery-item" role="listitem" tabindex="0" data-index="${index}" aria-label="View ${item.title}">
        <img src="${item.src}" alt="${item.alt}" loading="lazy">
        <div class="gallery-caption">
          <strong>${item.title}</strong>
          <span>${item.category}</span>
        </div>
      </article>
    `
    )
    .join("");
}

function initNavigation() {
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (primaryNav && primaryNav.classList.contains("open")) {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 20);
    }

    let currentId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === currentId);
    });
  });
}

function initLightbox() {
  const grid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightbox-img");
  const captionEl = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (!grid || !lightbox) return;

  const openAt = (index) => {
    currentGalleryIndex = (index + SCHOOL_CONFIG.gallery.length) % SCHOOL_CONFIG.gallery.length;
    const item = SCHOOL_CONFIG.gallery[currentGalleryIndex];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    captionEl.textContent = `${item.title} — ${item.category}`;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".gallery-item");
    if (card) openAt(Number(card.dataset.index));
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".gallery-item");
      if (card) {
        e.preventDefault();
        openAt(Number(card.dataset.index));
      }
    }
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => openAt(currentGalleryIndex - 1));
  nextBtn.addEventListener("click", () => openAt(currentGalleryIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") openAt(currentGalleryIndex - 1);
    if (e.key === "ArrowRight") openAt(currentGalleryIndex + 1);
  });
}

function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
