document.addEventListener("DOMContentLoaded", () => {
  // -----------------------------
  // Mobile navigation
  // -----------------------------
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // -----------------------------
  // Active navbar link
  // -----------------------------
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach(section => sectionObserver.observe(section));

  // -----------------------------
  // Scroll reveal
  // -----------------------------
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10 });

    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // -----------------------------
  // Project filtering
  // -----------------------------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectRows = document.querySelectorAll(".work-row");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(btn => {
        const active = btn === button;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      projectRows.forEach(row => {
        const show = filter === "all" || row.dataset.category === filter;
        row.classList.toggle("hidden", !show);
      });
    });
  });

  // -----------------------------
  // Live Demo: open project image and full description in a popup
  // -----------------------------
  const projectModal = document.getElementById("projectModal");
  const projectModalClose = document.getElementById("projectModalClose");
  const projectModalTitle = document.getElementById("projectModalTitle");
  const projectModalImage = document.getElementById("projectModalImage");
  const projectModalDescription = document.getElementById("projectModalDescription");
  const projectModalTech = document.getElementById("projectModalTech");
  const projectModalFallback = document.getElementById("projectModalFallback");

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("button.work-demo").forEach(button => {
    button.addEventListener("click", () => {
      projectModalTitle.textContent = button.dataset.projectTitle || "Project";
      projectModalDescription.textContent = button.dataset.projectDescription || "";
      projectModalTech.innerHTML = "";
      (button.dataset.projectTech || "").split(" · ").filter(Boolean).forEach(tech => {
        const tag = document.createElement("span");
        tag.textContent = tech;
        projectModalTech.appendChild(tag);
      });

      projectModalImage.style.display = "block";
      projectModalFallback.style.display = "none";
      projectModalImage.src = button.dataset.projectImage || "";
      projectModalImage.onerror = () => {
        projectModalImage.style.display = "none";
        projectModalFallback.style.display = "grid";
      };

      projectModal.classList.add("open");
      projectModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      projectModalClose.focus();
    });
  });

  if (projectModalClose) projectModalClose.addEventListener("click", closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener("click", event => {
      if (event.target === projectModal) closeProjectModal();
    });
  }

  // -----------------------------
  // Project video demo popup
  // -----------------------------
  const videoModal = document.getElementById("videoModal");
  const videoModalClose = document.getElementById("videoModalClose");
  const videoModalTitle = document.getElementById("videoModalTitle");
  const videoPlayerWrap = document.getElementById("videoPlayerWrap");

  function closeVideoModal() {
    if (!videoModal) return;
    videoModal.classList.remove("open");
    videoModal.setAttribute("aria-hidden", "true");
    videoPlayerWrap.innerHTML = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".work-video").forEach(button => {
    button.addEventListener("click", () => {
      const row = button.closest(".work-row");
      const title = row?.querySelector(".work-main h3")?.textContent || "Project video demo";
      const url = (button.dataset.projectVideo || "").trim();
      videoModalTitle.textContent = title + " — Video Demo";
      videoPlayerWrap.innerHTML = "";
      if (!url) {
        const placeholder = document.createElement("p");
        placeholder.className = "video-placeholder";
        placeholder.innerHTML = '<i class="fa-solid fa-circle-play"></i><span>Video demo coming soon</span><small>Add a YouTube or MP4 URL to this project’s data-project-video attribute in index.html to display it here.</small>';
        videoPlayerWrap.appendChild(placeholder);
      } else if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
        const video = document.createElement("video");
        video.controls = true; video.autoplay = true; video.playsInline = true; video.src = url;
        videoPlayerWrap.appendChild(video);
      } else {
        let embedUrl = url;
        const youtubeMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
        if (youtubeMatch) embedUrl = "https://www.youtube-nocookie.com/embed/" + youtubeMatch[1] + "?autoplay=1";
        const frame = document.createElement("iframe");
        frame.src = embedUrl; frame.title = title + " video demo"; frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"; frame.allowFullscreen = true;
        videoPlayerWrap.appendChild(frame);
      }
      videoModal.classList.add("open");
      videoModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      videoModalClose.focus();
    });
  });
  if (videoModalClose) videoModalClose.addEventListener("click", closeVideoModal);
  if (videoModal) videoModal.addEventListener("click", event => { if (event.target === videoModal) closeVideoModal(); });

  // Ensure the footer control always scrolls to the top of the page.
  document.querySelectorAll(".back-top").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // -----------------------------
  // Project image lightbox
  // -----------------------------
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".image-btn").forEach(button => {
    button.addEventListener("click", () => {
      lightboxImage.src = button.dataset.image;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") { closeLightbox(); closeProjectModal(); closeVideoModal(); }
  });

  // -----------------------------
  // Chart.js
  // -----------------------------
  const chartFont = "'Inter', sans-serif";
  const gridColor = "rgba(120, 160, 195, 0.12)";
  const textColor = "#9fb2c8";

  const chartDefaults = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: textColor,
          font: { family: chartFont, size: 11 }
        }
      },
      tooltip: {
        backgroundColor: "#071625",
        borderColor: "rgba(53,224,255,.30)",
        borderWidth: 1,
        titleColor: "#ffffff",
        bodyColor: "#c9d9e8",
        padding: 12
      }
    }
  };

  const barCanvas = document.getElementById("projectBarChart");
  const pieCanvas = document.getElementById("projectPieChart");

  if (barCanvas && typeof Chart !== "undefined") {
    new Chart(barCanvas, {
      type: "bar",
      data: {
        labels: ["Power BI", "Excel", "Python", "SQL"],
        datasets: [{
          label: "Projects",
          data: [4, 6, 2, 3],
          backgroundColor: [
            "rgba(53, 224, 255, 0.78)",
            "rgba(155, 123, 255, 0.78)",
            "rgba(168, 36, 153, 0.78)",
            "rgba(59, 230, 165, 0.78)"
          ],
          borderColor: ["#35e0ff", "#9b7bff", "#791b7c", "#3be6a5"],
          borderWidth: 1,
          borderRadius: 8
        }]
      },
      options: {
        ...chartDefaults,
        scales: {
          x: {
            ticks: { color: textColor, font: { family: chartFont, size: 11 } },
            grid: { display: false }
          },
          y: {
            beginAtZero: true,
            suggestedMax: 10,
            ticks: { color: textColor, stepSize: 1, precision: 0 },
            grid: { color: gridColor }
          }
        }
      }
    });
  }

  if (pieCanvas && typeof Chart !== "undefined") {
    new Chart(pieCanvas, {
      type: "doughnut",
      data: {
        labels: ["Power BI", "Excel", "Python", "SQL"],
        datasets: [{
          data: [4, 6, 2, 3],
          backgroundColor: ["#35e0ff", "#9b7bff", "#791b7c", "#3be6a5"],
          borderColor: "#0a1727",
          borderWidth: 5,
          hoverOffset: 8
        }]
      },
      options: {
        ...chartDefaults,
        cutout: "65%",
        plugins: {
          ...chartDefaults.plugins,
          legend: {
            position: "bottom",
            labels: {
              color: textColor,
              padding: 18,
              font: { family: chartFont, size: 11 }
            }
          }
        }
      }
    });
  }

  // -----------------------------
  // Professional highlights carousel
  // -----------------------------
  const slides = [...document.querySelectorAll(".highlight-slide")];
  const dotsContainer = document.getElementById("highlightDots");
  const prevButton = document.getElementById("prevHighlight");
  const nextButton = document.getElementById("nextHighlight");
  let currentSlide = 0;
  let autoPlay;

  function renderDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.className = `slider-dot${index === currentSlide ? " active" : ""}`;
      dot.setAttribute("aria-label", `Show highlight ${index + 1}`);
      dot.addEventListener("click", () => {
        currentSlide = index;
        updateSlide();
        restartAutoPlay();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function updateSlide() {
    slides.forEach((slide, index) => {
      slide.classList.toggle("active", index === currentSlide);
    });
    renderDots();
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide();
  }

  function previousSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide();
  }

  function restartAutoPlay() {
    clearInterval(autoPlay);
    autoPlay = setInterval(nextSlide, 5000);
  }

  if (slides.length) {
    prevButton.addEventListener("click", () => {
      previousSlide();
      restartAutoPlay();
    });

    nextButton.addEventListener("click", () => {
      nextSlide();
      restartAutoPlay();
    });

    updateSlide();
    restartAutoPlay();
  }

  // Pause carousel while user is hovering/focusing on it.
  const slider = document.querySelector(".highlight-slider");
  if (slider) {
    slider.addEventListener("mouseenter", () => clearInterval(autoPlay));
    slider.addEventListener("mouseleave", restartAutoPlay);
    slider.addEventListener("focusin", () => clearInterval(autoPlay));
    slider.addEventListener("focusout", restartAutoPlay);
  }
});
