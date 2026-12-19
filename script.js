// Mobile Navigation Toggle
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Contact Form Validation
const form = document.getElementById("contactForm");

if (form) {
  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const topicInput = document.getElementById("topic");
  const messageInput = document.getElementById("message");
  const agreeTermsInput = document.getElementById("agreeTerms");
  const charCounter = document.getElementById("charCounter");
  const formBanner = document.getElementById("formBanner");
  const resetBtn = document.getElementById("resetBtn");

  const resetCounterStyle = () => {
    if (!charCounter) return;
    charCounter.textContent = "0 / 300";
    charCounter.style.background = "rgba(139, 92, 246, 0.16)";
    charCounter.style.color = "#a78bfa";
    charCounter.style.borderColor = "rgba(167, 139, 250, 0.25)";
  };

  const setFieldState = (input, errorId, message, isValid) => {
    const group = input.closest(".form-group");
    const errorEl = document.getElementById(errorId);

    if (errorEl) {
      errorEl.textContent = message;
    }

    if (group) {
      group.classList.toggle("invalid", !isValid);
      group.classList.toggle("valid", isValid && input.value.trim() !== "");
    }
  };

  const validateFullName = () => {
    const value = fullNameInput.value.trim();
    if (value.length < 2) {
      setFieldState(fullNameInput, "fullNameError", "Please enter your full name (at least 2 characters).", false);
      return false;
    }
    setFieldState(fullNameInput, "fullNameError", "", true);
    return true;
  };

  const validateEmail = () => {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(value)) {
      setFieldState(emailInput, "emailError", "Please enter a valid email address.", false);
      return false;
    }
    setFieldState(emailInput, "emailError", "", true);
    return true;
  };

  const validatePhone = () => {
    const value = phoneInput.value.trim();
    if (value === "") {
      setFieldState(phoneInput, "phoneError", "", true);
      return true;
    }
    const phonePattern = /^[+]?[0-9\s()-]{7,15}$/;
    if (!phonePattern.test(value)) {
      setFieldState(phoneInput, "phoneError", "Enter a valid phone number (7 to 15 digits).", false);
      return false;
    }
    setFieldState(phoneInput, "phoneError", "", true);
    return true;
  };

  const validateTopic = () => {
    if (!topicInput.value) {
      setFieldState(topicInput, "topicError", "Please select a subject.", false);
      return false;
    }
    setFieldState(topicInput, "topicError", "", true);
    return true;
  };

  const validateMessage = () => {
    const value = messageInput.value.trim();
    const len = messageInput.value.length;

    if (charCounter) {
      charCounter.textContent = `${len} / 300`;
      if (len >= 15) {
        charCounter.style.background = "rgba(16, 185, 129, 0.16)";
        charCounter.style.color = "#34d399";
        charCounter.style.borderColor = "rgba(52, 211, 153, 0.35)";
      } else {
        charCounter.style.background = "rgba(139, 92, 246, 0.16)";
        charCounter.style.color = "#a78bfa";
        charCounter.style.borderColor = "rgba(167, 139, 250, 0.25)";
      }
    }

    if (value.length < 15) {
      setFieldState(messageInput, "messageError", "Message must be at least 15 characters long.", false);
      return false;
    }
    setFieldState(messageInput, "messageError", "", true);
    return true;
  };

  const validateTerms = () => {
    const group = agreeTermsInput.closest(".form-group");
    const errorEl = document.getElementById("agreeTermsError");
    if (!agreeTermsInput.checked) {
      if (errorEl) errorEl.textContent = "Please confirm the details before submitting.";
      if (group) group.classList.add("invalid");
      return false;
    }
    if (errorEl) errorEl.textContent = "";
    if (group) group.classList.remove("invalid");
    return true;
  };

  fullNameInput.addEventListener("input", validateFullName);
  emailInput.addEventListener("input", validateEmail);
  phoneInput.addEventListener("input", validatePhone);
  topicInput.addEventListener("change", validateTopic);
  messageInput.addEventListener("input", validateMessage);
  agreeTermsInput.addEventListener("change", validateTerms);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isFormValid =
      validateFullName() &
      validateEmail() &
      validatePhone() &
      validateTopic() &
      validateMessage() &
      validateTerms();

    if (!isFormValid) {
      formBanner.hidden = false;
      formBanner.className = "form-banner error";
      formBanner.textContent = "Please fix the highlighted fields before submitting.";
      return;
    }

    formBanner.hidden = false;
    formBanner.className = "form-banner success";
    formBanner.textContent = `Thank you, ${fullNameInput.value.trim()}! Your message has been validated and submitted.`;

    form.reset();
    resetCounterStyle();
    form.querySelectorAll(".form-group").forEach((g) => {
      g.classList.remove("valid", "invalid");
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      formBanner.hidden = true;
      formBanner.textContent = "";
      resetCounterStyle();
      form.querySelectorAll(".error-text").forEach((el) => {
        el.textContent = "";
      });
      form.querySelectorAll(".form-group").forEach((g) => {
        g.classList.remove("valid", "invalid");
      });
    });
  }
}