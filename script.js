const menuToggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("site-links");
const mobileLayout = window.matchMedia("(max-width: 40rem)");

function setMenuOpen(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menu.hidden = mobileLayout.matches && !open;
}

function syncNavigation() {
    menuToggle.hidden = !mobileLayout.matches;
    menu.classList.toggle("is-enhanced", mobileLayout.matches);
    setMenuOpen(false);
}

menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (link && mobileLayout.matches) {
        const section = document.getElementById(link.hash.slice(1));
        setMenuOpen(false);
        if (section) {
            section.setAttribute("tabindex", "-1");
            section.focus({ preventScroll: true });
        }
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuToggle.focus();
    }
});

mobileLayout.addEventListener("change", syncNavigation);
syncNavigation();

const filters = document.querySelector(".catalog-filters");
const projects = document.querySelectorAll(".catalog .case-card");

function filterProjects(filter) {
    for (const project of projects) {
        project.hidden = filter === "ios" && project.dataset.projectPlatform === "cross-platform";
    }
    for (const button of filters.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    }
}

filters.hidden = false;
filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (button) filterProjects(button.dataset.filter);
});

function expandProject(id) {
    const project = document.getElementById(id);
    if (!project?.classList.contains("case-card")) return;
    const details = project.querySelector("details");
    if (!details) return;
    if (project.hidden) filterProjects("all");
    details.open = true;
}

function openLinkedProject() {
    expandProject(window.location.hash.slice(1));
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
        expandProject(link.hash.slice(1));
    });
});
window.addEventListener("hashchange", openLinkedProject);
openLinkedProject();

document.querySelectorAll("[data-stack-track]").forEach((controls) => {
    const track = document.getElementById(controls.dataset.stackTrack);
    const [previous, next] = controls.querySelectorAll("button");
    const cards = [...track.children];
    const dots = cards.map((card, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", `Show ${controls.dataset.stackItem} ${index + 1} of ${cards.length}`);
        dot.setAttribute("aria-controls", track.id);
        dot.addEventListener("click", () => showCard(index, "dot"));
        return dot;
    });
    let active = 0;
    let swipeStart;
    let suppressClick = false;

    function showCard(index, method) {
        const prior = active;
        const restoreFocus = cards[active].contains(document.activeElement);
        active = (index + cards.length) % cards.length;
        cards.forEach((card, position) => {
            const offset = position - active;
            const distance = Math.abs(offset);
            const wrappedOffset = distance > cards.length / 2
                ? offset - Math.sign(offset) * cards.length
                : offset;
            const selected = position === active;
            card.style.setProperty("--offset", wrappedOffset);
            card.style.setProperty("--distance", Math.abs(wrappedOffset));
            card.classList.toggle("is-active", selected);
            card.inert = !selected;
            dots[position].setAttribute("aria-pressed", String(selected));
        });
        if (method && prior !== active) {
            track.dispatchEvent(new CustomEvent("portfolio:carousel", {
                bubbles: true,
                detail: { method, slide_index: active + 1 },
            }));
        }
        if (restoreFocus) cards[active].querySelector("a").focus({ preventScroll: true });
    }

    previous.addEventListener("click", () => showCard(active - 1, "arrow"));
    next.addEventListener("click", () => showCard(active + 1, "arrow"));
    track.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        showCard(active + (event.key === "ArrowLeft" ? -1 : 1), "keyboard");
    });
    track.addEventListener("dragstart", (event) => event.preventDefault());
    track.addEventListener("pointerdown", (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        suppressClick = false;
        swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    });
    track.addEventListener("pointercancel", () => { swipeStart = undefined; });
    window.addEventListener("pointerup", (event) => {
        if (swipeStart?.id !== event.pointerId) return;
        const deltaX = event.clientX - swipeStart.x;
        const deltaY = event.clientY - swipeStart.y;
        swipeStart = undefined;
        if (Math.abs(deltaX) < 36 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
        suppressClick = true;
        showCard(active + (deltaX < 0 ? 1 : -1), "swipe");
    });
    track.addEventListener("click", (event) => {
        if (!suppressClick || event.detail === 0) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
    }, true);

    controls.querySelector(".writing-dots").append(...dots);
    showCard(0);
    track.classList.add("is-stacked");
    controls.hidden = false;
});

const projectTrack = document.getElementById("project-gallery-track");
const projectControls = document.querySelector(".project-carousel-controls");

if (projectTrack && projectControls) {
    const [previousProject, nextProject] = projectControls.querySelectorAll("button");
    const [firstProject, secondProject] = projectTrack.children;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scrollPosition = projectTrack.scrollLeft;
    let settle;
    let drag;

    function updateProjectCarousel() {
        const position = projectTrack.scrollLeft;
        previousProject.disabled = position <= 1;
        nextProject.disabled = position >= projectTrack.scrollWidth - projectTrack.clientWidth - 1;
        const movement = position - scrollPosition;
        scrollPosition = position;
        if (!movement || reducedMotion.matches) return;
        const tilt = Math.max(-16, Math.min(16, movement * -.65));
        projectTrack.style.setProperty("--project-tilt", `${tilt}deg`);
        window.clearTimeout(settle);
        settle = window.setTimeout(() => projectTrack.style.removeProperty("--project-tilt"), 110);
    }

    function moveProject(direction, method) {
        if ((direction < 0 ? previousProject : nextProject).disabled) return;
        projectTrack.dispatchEvent(new CustomEvent("portfolio:carousel", {
            bubbles: true,
            detail: { method, direction: direction < 0 ? "previous" : "next" },
        }));
        const gap = parseFloat(getComputedStyle(projectTrack).columnGap);
        projectTrack.scrollBy({
            left: direction * (firstProject.offsetWidth + gap),
            behavior: reducedMotion.matches ? "instant" : "smooth",
        });
    }

    previousProject.addEventListener("click", () => moveProject(-1, "arrow"));
    nextProject.addEventListener("click", () => moveProject(1, "arrow"));
    projectTrack.addEventListener("keydown", (event) => {
        if (event.target !== projectTrack || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        moveProject(event.key === "ArrowLeft" ? -1 : 1, "keyboard");
    });
    projectTrack.addEventListener("scroll", updateProjectCarousel, { passive: true });
    window.addEventListener("resize", updateProjectCarousel);
    projectTrack.addEventListener("dragstart", (event) => event.preventDefault());
    projectTrack.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0) return;
        drag = { id: event.pointerId, x: event.clientX, position: projectTrack.scrollLeft, moved: false };
    });
    window.addEventListener("pointermove", (event) => {
        if (drag?.id !== event.pointerId || !(event.buttons & 1)) return;
        const delta = event.clientX - drag.x;
        if (!drag.moved && Math.abs(delta) < 8) return;
        drag.moved = true;
        projectTrack.classList.add("is-dragging");
        projectTrack.scrollLeft = drag.position - delta;
    });
    function endProjectDrag(event) {
        if (drag?.id !== event.pointerId) return;
        projectTrack.classList.remove("is-dragging");
        if (drag.moved && event.type === "pointerup") {
            const suppressDragClick = (click) => {
                if (click.detail === 0) return;
                click.preventDefault();
                click.stopPropagation();
            };
            projectTrack.addEventListener("click", suppressDragClick, { capture: true, once: true });
            window.setTimeout(() => projectTrack.removeEventListener("click", suppressDragClick, true), 0);
        }
        drag = undefined;
    }
    window.addEventListener("pointerup", endProjectDrag);
    window.addEventListener("pointercancel", endProjectDrag);

    if (secondProject) {
        projectTrack.classList.add("is-carousel");
        projectControls.hidden = false;
        updateProjectCarousel();
    }
}

const enquiry = document.getElementById("enquiry-form");
const contactEndpoint = enquiry.dataset.endpoint;
const sendMessage = enquiry.querySelector('button[type="submit"]');
const contactStatus = enquiry.querySelector(".contact-status");
const contactEmail = enquiry.elements.namedItem("email");

const emailError = document.getElementById("contact-email-error");

function updateContactEmailError() {
    const invalid = !contactEmail.validity.valid;
    contactEmail.setAttribute("aria-invalid", String(invalid));
    emailError.textContent = invalid
        ? (contactEmail.validity.valueMissing
            ? "Enter your email address."
            : "Enter an email address like name@example.com.")
        : "";
}

contactEmail.addEventListener("blur", () => {
    if (contactEmail.value) updateContactEmailError();
});
contactEmail.addEventListener("invalid", (event) => {
    event.preventDefault();
    updateContactEmailError();
    if (enquiry.querySelector(":invalid") === contactEmail) contactEmail.focus();
});
contactEmail.addEventListener("input", () => {
    if (contactEmail.getAttribute("aria-invalid") === "true") updateContactEmailError();
});
contactEmail.form.addEventListener("reset", () => {
    contactEmail.removeAttribute("aria-invalid");
    emailError.textContent = "";
});

if (contactEndpoint) {
    sendMessage.disabled = false;
    contactStatus.textContent = "";
}

enquiry.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sendMessage.disabled) return;

    sendMessage.disabled = true;
    contactStatus.dataset.state = "";
    contactStatus.textContent = "Sending your message…";
    try {
        const response = await fetch(contactEndpoint, {
            method: "POST",
            body: new URLSearchParams(new FormData(enquiry)),
            credentials: "omit",
        });
        if (!response.ok || (await response.json()).ok !== true) {
            throw new Error("Google Forms did not confirm the submission.");
        }
        enquiry.reset();
        contactStatus.dataset.state = "success";
        contactStatus.textContent = "Thanks! Your message was sent.";
        enquiry.dispatchEvent(new CustomEvent("portfolio:contact-sent", { bubbles: true }));
    } catch {
        contactStatus.dataset.state = "error";
        contactStatus.textContent = "We couldn’t confirm delivery. Your message is still here. You can also contact me by email.";
    } finally {
        sendMessage.disabled = false;
    }
});

const contactBubble = document.querySelector(".contact-bubble");
const contactSection = document.getElementById("contact");

contactBubble.addEventListener("click", () => {
    document.getElementById("contact-title").focus({ preventScroll: true });
});

if ("IntersectionObserver" in window) {
    const contactObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && document.activeElement === contactBubble) return;
        contactBubble.hidden = entry.isIntersecting;
    });
    contactObserver.observe(contactSection);
    contactBubble.addEventListener("blur", () => {
        const section = contactSection.getBoundingClientRect();
        contactBubble.hidden = section.top < window.innerHeight && section.bottom > 0;
    });
}
