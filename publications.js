const paperList = document.getElementById("paper-list");
const papers = Array.from(paperList.children);
const fallback = document.querySelector(".more-papers");
const collapsePapers = document.querySelector(".collapse-papers");
const morePapers = document.createElement("button");
morePapers.type = "button";
morePapers.className = fallback.className;
morePapers.textContent = fallback.textContent;
morePapers.setAttribute("aria-controls", paperList.id);
const initialCount = Math.min(5, papers.length);
const batchSize = 10;
let visibleCount = paperList.matches(":target") ? papers.length : initialCount;

function renderList() {
  papers.forEach((paper, index) => {
    paper.hidden = index >= visibleCount;
  });
  morePapers.hidden = visibleCount >= papers.length;
  collapsePapers.hidden = visibleCount <= initialCount;
}
renderList();
paperList.classList.add("ready");
fallback.replaceWith(morePapers);

async function changeCount(nextCount) {
  if (paperList.classList.contains("animating") || nextCount === visibleCount) return;

  const previousCount = visibleCount;
  const expanding = nextCount > previousCount;
  const start = paperList.getBoundingClientRect();
  if (expanding) {
    for (const paper of papers.slice(previousCount, nextCount)) {
      paper.hidden = false;
    }
  }

  if (paperList.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const endHeight = papers[nextCount - 1].getBoundingClientRect().bottom - start.top;
    paperList.classList.add("animating");
    const animation = paperList.animate(
      [{ height: start.height + "px" }, { height: endHeight + "px" }],
      { duration: 420, easing: "ease-in-out", fill: "forwards" }
    );
    await animation.finished.catch(() => {});
    animation.cancel();
    paperList.classList.remove("animating");
  }

  visibleCount = nextCount;
  renderList();
  if (expanding) {
    const firstHeading = papers[previousCount].querySelector("h3");
    firstHeading.tabIndex = -1;
    firstHeading.focus({ preventScroll: true });
  } else {
    morePapers.focus({ preventScroll: true });
  }
}

morePapers.addEventListener("click", () => changeCount(Math.min(visibleCount + batchSize, papers.length)));
collapsePapers.addEventListener("click", () => changeCount(initialCount));
