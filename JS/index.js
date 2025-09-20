// Add search functionality
document.addEventListener("DOMContentLoaded", () => {
  const searchBar = document.createElement("input");
  searchBar.type = "text";
  searchBar.id = "searchBar";
  searchBar.placeholder = "Search cocktails...";
  
  document.querySelector("header").appendChild(searchBar);

  const sections = document.querySelectorAll("main section");

  searchBar.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    sections.forEach(section => {
      const title = section.querySelector("h2").textContent.toLowerCase();
      if (title.includes(term)) {
        section.style.display = "block";
      } else {
        section.style.display = "none";
      }
    });
  });
});

// Optional: Click to expand instructions
document.addEventListener("click", (e) => {
  if (e.target.closest("section")) {
    const content = e.target.closest("section").querySelector(".content");
    content.classList.toggle("expanded");
  }
});