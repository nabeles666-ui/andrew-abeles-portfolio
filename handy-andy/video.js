const player = document.querySelector("#player");
const status = document.querySelector("#player-status");
const controls = Array.from(document.querySelectorAll("#part-controls button"));

function playPart(button) {
  const { video, part } = button.dataset;
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${video}?autoplay=1&rel=0`;
  frame.title = `The Seven Universal Laws, part ${part}`;
  frame.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  player.replaceChildren(frame);
  controls.forEach((control) => control.setAttribute("aria-pressed", String(control === button)));
  status.textContent = `Part ${part} selected.`;
  frame.focus();
}

document.querySelector("#play-first").addEventListener("click", () => playPart(controls[0]));
controls.forEach((button) => button.addEventListener("click", () => playPart(button)));
