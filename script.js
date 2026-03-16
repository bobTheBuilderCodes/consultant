const appointmentForm = document.querySelector("[data-appointment-form]");
const contactEmailEl = document.querySelector("[data-contact-email]");
const copyButton = document.querySelector("[data-copy-email]");

const CONSULTANT_EMAIL = "hello@consultantstudio.com";

if (contactEmailEl) {
  contactEmailEl.textContent = CONSULTANT_EMAIL;
}

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CONSULTANT_EMAIL);
      copyButton.textContent = "Copied!";
      setTimeout(() => {
        copyButton.textContent = "Copy email address";
      }, 2000);
    } catch (error) {
      alert("Copy failed. Please copy the email manually.");
    }
  });
}

if (appointmentForm) {
  appointmentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(appointmentForm);
    const payload = Object.fromEntries(formData.entries());

    const subject = encodeURIComponent(
      `Appointment request from ${payload.name || "Prospective Client"}`
    );

    const bodyLines = [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Company: ${payload.company || "N/A"}`,
      `Service interest: ${payload.service}`,
      `Preferred date: ${payload.date}`,
      `Preferred time: ${payload.time}`,
      "",
      "Project details:",
      payload.details,
    ];

    const body = encodeURIComponent(bodyLines.join("\n"));

    window.location.href = `mailto:${CONSULTANT_EMAIL}?subject=${subject}&body=${body}`;
  });
}
