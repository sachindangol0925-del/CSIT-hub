const searchInput = document.querySelector("#searchInput");
const semesterFilter = document.querySelector("#semesterFilter");
const cards = [...document.querySelectorAll(".resource-card")];
const emptyState = document.querySelector("#emptyState");

function filterResources() {
  const query = searchInput.value.trim().toLowerCase();
  const semester = semesterFilter.value;
  let visibleCount = 0;

  cards.forEach((card) => {
    const searchableText = `${card.textContent} ${card.dataset.search}`.toLowerCase();
    const matchesSearch = searchableText.includes(query);
    const matchesSemester = semester === "all" || card.dataset.semester === semester;
    const shouldShow = matchesSearch && matchesSemester;

    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });

  emptyState.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterResources);
semesterFilter.addEventListener("change", filterResources);
document.querySelector("#year").textContent = new Date().getFullYear();
