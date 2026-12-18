const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 800px)").matches) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

const noteForm = document.querySelector("#note-form");

if (noteForm instanceof HTMLFormElement) {
  const status = document.querySelector("#form-status");

  noteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!noteForm.reportValidity()) return;

    if (status) {
      status.textContent = "Thanks for sharing your note. This demo doesn't send or store it.";
      status.classList.remove("is-error");
    }
    noteForm.reset();
  });
}
