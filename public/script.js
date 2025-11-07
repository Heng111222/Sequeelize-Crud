// Sidebar toggle
const sidebarToggle = document.querySelectorAll("#sidebarToggle");
const sidebar = document.getElementById("sidebar");
const content = document.querySelector(".content");
const navbar = document.querySelector(".navbar");

sidebarToggle.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (sidebar) sidebar.classList.toggle("collapsed");
    if (content) content.classList.toggle("collapsed");
    if (navbar) navbar.classList.toggle("collapsed");
  });
});

// Highlight active link based on route
const navLinks = document.querySelectorAll("#sidebar .nav-link");
const currentPath = window.location.pathname;

// Loop through links
navLinks.forEach((link) => {
  const linkPath = link.getAttribute("href");

  // Remove active first
  link.classList.remove("active");

  // Check if current URL matches link href
  if (linkPath === currentPath) {
    link.classList.add("active");

    // Auto-open dropdown if inside collapse menu
    const parentCollapse = link.closest(".collapse");
    if (parentCollapse) {
      parentCollapse.classList.add("show");
      const toggleLink = parentCollapse.previousElementSibling;
      if (toggleLink && toggleLink.classList.contains("dropdown-toggle")) {
        toggleLink.classList.add("active");
      }
    }
  }

  // Keep manual click highlight for navigation within page
  link.addEventListener("click", function () {
    navLinks.forEach((l) => l.classList.remove("active"));
    this.classList.add("active");
  });
});
