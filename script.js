// 🌙 Dark/Light Mode Toggle
const toggle = document.getElementById('modeToggle');
toggle.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
  document.body.classList.toggle('light-mode');
});

// 🌟 Modal Popup Logic
const modal = document.getElementById("profileModal");
const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");
const modalBio = document.getElementById("modalBio");
const closeBtn = document.querySelector(".close-btn");

document.querySelectorAll(".flip-card").forEach(card => {
  card.addEventListener("click", () => {
    const name = card.querySelector("h3")?.textContent || "No name";
    const role = card.querySelector(".role")?.textContent || "No role";
    const bio = card.querySelector(".bio")?.textContent || "No bio available.";

    modalName.textContent = name;
    modalRole.textContent = role;
    modalBio.textContent = bio;
    modal.style.display = "block";
  });
});

closeBtn?.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", e => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// 🔍 Filter by Role
const roleFilter = document.getElementById("roleFilter");
roleFilter.addEventListener("change", () => {
  const selected = roleFilter.value.toLowerCase();
  document.querySelectorAll(".flip-card").forEach(card => {
    const roleText = card.querySelector(".role")?.textContent.toLowerCase() || "";
    const match = selected === "all" || roleText.includes(selected);
    card.style.display = match ? "block" : "none";
  });
});
