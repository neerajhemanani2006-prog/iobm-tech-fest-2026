const toggleBtn = document.getElementById("toggleScheduleBtn");
const scheduleNote = document.getElementById("scheduleNote");
const scheduleHeading = document.querySelector("#schedule article h3");

let isHighlighted = false;

if (toggleBtn && scheduleNote && scheduleHeading) {
  toggleBtn.addEventListener("click", () => {
    isHighlighted = !isHighlighted;

    if (isHighlighted) {
      scheduleHeading.style.color = "#fde047";
      scheduleNote.textContent = "Morning session highlighted: Opening Ceremony at 09:30 AM in the Main Auditorium.";
      toggleBtn.textContent = "Reset Highlight";
    } else {
      scheduleHeading.style.color = "";
      scheduleNote.textContent = "";
      toggleBtn.textContent = "Highlight Morning Session";
    }
  });
}
const form = document.getElementById("registrationForm");
const formStatus = document.getElementById("formStatus");

if (form && formStatus) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const passType = document.getElementById("passType").value;

    const phonePattern = /^(03\d{2}-?\d{7}|\+92-?3\d{2}-?\d{7})$/;

    if (fullName.length < 3) {
      formStatus.textContent = "Please enter your full name (at least 3 characters).";
      formStatus.style.color = "#f87171";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formStatus.textContent = "Please enter a valid email address.";
      formStatus.style.color = "#f87171";
      return;
    }

    if (!phonePattern.test(phone)) {
      formStatus.textContent = "Please enter a valid Pakistani mobile number (e.g., 03XX-XXXXXXX).";
      formStatus.style.color = "#f87171";
      return;
    }

    if (!passType) {
      formStatus.textContent = "Please select an event pass.";
      formStatus.style.color = "#f87171";
      return;
    }

    formStatus.textContent = `Registration recorded for ${fullName} (${passType.toUpperCase()} pass). Confirmation details will be sent to ${email}.`;
    formStatus.style.color = "#4ade80";
    form.reset();
  });
}