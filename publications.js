const papers = Array.from(document.querySelectorAll("#paper-list > li"));
const morePapers = document.querySelector(".more-papers");
const batchSize = 10;
let visibleCount = 5;

for (const paper of papers.slice(visibleCount)) {
  paper.hidden = true;
}
morePapers.hidden = visibleCount >= papers.length;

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
