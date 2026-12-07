const paperList = document.getElementById("paper-list");
const papers = Array.from(paperList.children);
const fallback = document.querySelector(".more-papers");
const morePapers = document.createElement("button");
morePapers.type = "button";
morePapers.className = fallback.className;
morePapers.textContent = fallback.textContent;
morePapers.setAttribute("aria-controls", paperList.id);
const batchSize = 10;
let visibleCount = paperList.matches(":target") ? papers.length : 5;

for (const paper of papers.slice(visibleCount)) {
  paper.hidden = true;
}
morePapers.hidden = visibleCount >= papers.length;
paperList.classList.add("ready");
fallback.replaceWith(morePapers);

morePapers.addEventListener("click", () => {
  const batch = papers.slice(visibleCount, visibleCount + batchSize);
  for (const paper of batch) {
    paper.hidden = false;
  }
  visibleCount += batch.length;
  morePapers.hidden = visibleCount >= papers.length;

  const firstHeading = batch[0].querySelector("h3");
  firstHeading.tabIndex = -1;
  firstHeading.focus({ preventScroll: true });
});
