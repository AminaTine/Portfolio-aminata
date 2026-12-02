
// =====================================
// 1. AFFICHAGE DES PROJETS
// =====================================

function showProjects(type) {
    const individualProjects = document.getElementById("individual-projects");
    const groupProjects = document.getElementById("group-projects");

    if (!individualProjects || !groupProjects) return;

    if (type === "individual") {
        individualProjects.style.display = "flex";
        groupProjects.style.display = "none";
    } else if (type === "group") {
        individualProjects.style.display = "none";
        groupProjects.style.display = "flex";
    }
}

// =====================================
// 2. APPARITION DES SECTIONS AU DÉFILEMENT
// =====================================

document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        sections.forEach((section) => {
            observer.observe(section);
        });
    } else {
        sections.forEach((section) => {
            section.classList.add("visible");
        });
    }
});

// =====================================
// 3. MODE CLAIR / MODE SOMBRE
// =====================================

document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");

    if (!header) return;

    const themeButton = document.createElement("button");

    themeButton.type = "button";
    themeButton.className = "theme-button";
    themeButton.textContent = "☾";
    themeButton.setAttribute("aria-label", "Activer le mode sombre");
    themeButton.setAttribute("title", "Changer de thème");

    header.appendChild(themeButton);

    themeButton.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");

        themeButton.textContent = isDark ? "☀" : "☾";

        themeButton.setAttribute(
            "aria-label",
            isDark ? "Activer le mode clair" : "Activer le mode sombre"
        );
    });
});

// =====================================
// 4. FENÊTRE D'AFFICHAGE DES PROJETS
// =====================================

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("project-modal");
    const modalImage = document.getElementById("modal-image");
    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const modalTechnologies = document.getElementById("modal-technologies");
    const closeButton = modal?.querySelector(".project-modal-close");

    if (!modal || !modalImage || !modalTitle || !modalDescription || !modalTechnologies) return;

    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".project-images img").forEach((image) => {
        image.setAttribute("tabindex", "0");
        image.setAttribute("role", "button");

        function openModal() {
            const project = image.closest(".project");
            const title = project?.querySelector("h3")?.textContent.trim() || "Projet";
            const description = project?.dataset.description || project?.querySelector("p")?.textContent.trim() || "";
            const technologies = project?.dataset.technologies?.split("|") || [];

            modalImage.src = image.currentSrc || image.src;
            modalImage.alt = image.alt;
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            modalTechnologies.innerHTML = "";

            technologies.forEach((technology) => {
                const tag = document.createElement("span");
                tag.textContent = technology;
                modalTechnologies.appendChild(tag);
            });

            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
            closeButton?.focus();
        }

        image.addEventListener("click", openModal);
        image.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openModal();
            }
        });
    });

    closeButton?.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("open")) {
            closeModal();
        }
    });
});
