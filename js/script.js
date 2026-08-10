document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const year = document.querySelector("#year");

  // Mobile navigation
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Zatvori meni" : "Otvori meni",
      );
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Otvori meni");
      });
    });
  }

  // Scroll reveal
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  // Active navigation item
  const sections = document.querySelectorAll("main section[id]");

  const updateActiveLink = () => {
    const scrollPosition = window.scrollY + 180;

    let currentId = "top";

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  // Order modal and EmailJS
  const orderButtons = document.querySelectorAll(".order-button");
  const orderOverlay = document.querySelector("#orderOverlay");
  const orderForm = document.querySelector("#orderForm");
  const orderName = document.querySelector("#orderName");
  const invitationNameInput = document.querySelector("#invitationName");
  const orderStatus = document.querySelector("#orderStatus");
  const orderSubmit = document.querySelector("#orderSubmit");
  const orderClose = document.querySelector(".modal-close");
  const orderDate = document.querySelector("#orderDate");

  const emailServiceId = "YOUR_SERVICE_ID";
  const emailTemplateId = "YOUR_TEMPLATE_ID";

  const toggleOrderModal = (open) => {
    if (!orderOverlay) return;
    orderOverlay.hidden = !open;
    orderOverlay.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) {
      orderForm?.reset();
      orderStatus?.classList.remove("is-success", "is-error");
      if (orderStatus) {
        orderStatus.textContent = "";
      }
    }
  };

  const openOrderModal = (name) => {
    if (!orderOverlay || !orderName || !invitationNameInput) return;
    orderName.textContent = name;
    invitationNameInput.value = name;
    if (orderDate) {
      orderDate.value = "";
    }
    toggleOrderModal(true);
  };

  orderButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.orderName;
      if (name) {
        openOrderModal(name);
      }
    });
  });

  const imageButtons = document.querySelectorAll(".product-image");
  const imageViewerOverlay = document.querySelector("#imageViewerOverlay");
  const imageViewerCaption = document.querySelector("#imageViewerCaption");
  const imageViewerPlaceholder = document.querySelector(
    "#imageViewerPlaceholder",
  );
  const imageViewerClose = document.querySelector(".image-viewer-close");

  const toggleImageViewer = (open) => {
    if (!imageViewerOverlay) return;
    imageViewerOverlay.hidden = !open;
    imageViewerOverlay.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  const openImageViewer = (button) => {
    if (!imageViewerOverlay || !imageViewerCaption || !imageViewerPlaceholder)
      return;
    const name = button.dataset.imageName ?? "Pozivnica";
    const imageSrc =
      button.dataset.imageSrc ??
      button.style.backgroundImage?.slice(5, -2) ??
      "";

    imageViewerCaption.textContent = name;
    imageViewerPlaceholder.style.backgroundImage = `url('${imageSrc}')`;
    toggleImageViewer(true);
  };

  imageButtons.forEach((button) => {
    button.addEventListener("click", () => openImageViewer(button));
  });

  imageViewerClose?.addEventListener("click", () => toggleImageViewer(false));

  orderClose?.addEventListener("click", () => toggleOrderModal(false));

  orderOverlay?.addEventListener("click", (event) => {
    if (event.target === orderOverlay) {
      toggleOrderModal(false);
    }
  });

  imageViewerOverlay?.addEventListener("click", (event) => {
    if (event.target === imageViewerOverlay) {
      toggleImageViewer(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (orderOverlay && orderOverlay.classList.contains("is-open")) {
        toggleOrderModal(false);
      }
      if (
        imageViewerOverlay &&
        imageViewerOverlay.classList.contains("is-open")
      ) {
        toggleImageViewer(false);
      }
    }
  });

  if (orderForm) {
    orderForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!window.emailjs || typeof emailjs.send !== "function") {
        if (orderStatus) {
          orderStatus.textContent =
            "EmailJS nije konfigurisan. Proveri javni ključ i identifikatore u kodu.";
          orderStatus.classList.add("is-error");
        }
        return;
      }

      const formData = new FormData(orderForm);
      const templateParams = {
        invitation_name: formData.get("invitation_name")?.toString() ?? "",
        quantity: formData.get("quantity")?.toString() ?? "",
        event_date: formData.get("event_date")?.toString() ?? "",
        customer_email: formData.get("customer_email")?.toString() ?? "",
        contact_phone: formData.get("contact_phone")?.toString() ?? "",
        order_address: formData.get("order_address")?.toString() ?? "",
        extra_message: formData.get("extra_message")?.toString() ?? "",
      };

      orderSubmit.disabled = true;
      if (orderStatus) {
        orderStatus.textContent = "Šaljem narudžbinu...";
        orderStatus.classList.remove("is-success", "is-error");
      }

      emailjs
        .send(emailServiceId, emailTemplateId, templateParams)
        .then(() => {
          if (orderStatus) {
            orderStatus.textContent = "Hvala! Narudžbina je poslata.";
            orderStatus.classList.add("is-success");
          }
          orderForm.reset();
        })
        .catch((error) => {
          console.error("EmailJS error:", error);
          if (orderStatus) {
            orderStatus.textContent =
              "Došlo je do greške prilikom slanja. Proveri EmailJS podatke.";
            orderStatus.classList.add("is-error");
          }
        })
        .finally(() => {
          orderSubmit.disabled = false;
        });
    });
  }

  // Footer year
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
