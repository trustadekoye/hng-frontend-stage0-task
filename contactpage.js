document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");

  // Get form elements
  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const subjectInput = document.getElementById("contactSubject");
  const messageInput = document.getElementById("contactMessage");

  // Get error elements
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");

  // Validation functions
  const validateName = () => {
    const value = nameInput.value.trim();
    if (value === "") {
      showError(nameInput, nameError, "I'd need your full name");
      return false;
    }
    clearError(nameInput, nameError);
    return true;
  };

  const validateEmail = () => {
    const value = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
      showError(emailInput, emailError, "I'd need your email address too");
      return false;
    }

    if (!emailRegex.test(value)) {
      showError(
        emailInput,
        emailError,
        "Please enter a valid email address (e.g., name@example.com)"
      );
      return false;
    }

    clearError(emailInput, emailError);
    return true;
  };

  const validateSubject = () => {
    const value = subjectInput.value.trim();
    if (value === "") {
      showError(
        subjectInput,
        subjectError,
        "What's the subject of your message?"
      );
      return false;
    }
    clearError(subjectInput, subjectError);
    return true;
  };

  const validateMessage = () => {
    const value = messageInput.value.trim();

    if (value === "") {
      showError(messageInput, messageError, "A message is required");
      return false;
    }

    if (value.length < 10) {
      showError(
        messageInput,
        messageError,
        "Message must be at least 10 characters long"
      );
      return false;
    }

    clearError(messageInput, messageError);
    return true;
  };

  // Helper functions
  const showError = (input, errorElement, message) => {
    input.classList.add("error");
    input.setAttribute("aria-invalid", "true");
    errorElement.textContent = message;
  };

  const clearError = (input, errorElement) => {
    input.classList.remove("error");
    input.setAttribute("aria-invalid", "false");
    errorElement.textContent = "";
  };

  const clearAllErrors = () => {
    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(subjectInput, subjectError);
    clearError(messageInput, messageError);
  };

  const showSuccessMessage = () => {
    successMessage.classList.remove("hidden");
    successMessage.scrollIntoView({ behavior: "smooth", block: "start" });

    // Hide success message after 5 seconds
    setTimeout(() => {
      successMessage.classList.add("hidden");
    }, 5000);
  };

  const resetForm = () => {
    form.reset();
    clearAllErrors();
  };

  // Real-time validation on blur
  nameInput.addEventListener("blur", validateName);
  emailInput.addEventListener("blur", validateEmail);
  subjectInput.addEventListener("blur", validateSubject);
  messageInput.addEventListener("blur", validateMessage);

  // Clear error on input
  nameInput.addEventListener("input", () => {
    if (nameInput.classList.contains("error")) {
      validateName();
    }
  });

  emailInput.addEventListener("input", () => {
    if (emailInput.classList.contains("error")) {
      validateEmail();
    }
  });

  subjectInput.addEventListener("input", () => {
    if (subjectInput.classList.contains("error")) {
      validateSubject();
    }
  });

  messageInput.addEventListener("input", () => {
    if (messageInput.classList.contains("error")) {
      validateMessage();
    }
  });

  // Form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();

    // If all validations pass
    if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
      // Show success message
      showSuccessMessage();

      // Reset form after short delay
      setTimeout(() => {
        resetForm();
      }, 500);

      //   Logging the data to the console for now
      console.log("Form submitted successfully!", {
        name: nameInput.value,
        email: emailInput.value,
        subject: subjectInput.value,
        message: messageInput.value,
      });
    } else {
      // Focus on first error
      if (!isNameValid) {
        nameInput.focus();
      } else if (!isEmailValid) {
        emailInput.focus();
      } else if (!isSubjectValid) {
        subjectInput.focus();
      } else if (!isMessageValid) {
        messageInput.focus();
      }
    }
  });
});
