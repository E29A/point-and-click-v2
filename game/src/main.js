// Input and frame loop: walk to a hotspot, then act on it.
import { hotspots, newStory, useHotspot } from "./story.js";
import { paintInterface, paintScene } from "./scene.js";

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
const story = newStory();

// Screenshot states are real game states, reached the same way a
// player reaches them, so the cover shows the actual puzzle.
const shot = new URLSearchParams(location.search).get("shot");
if (shot === "cover" || shot === "clue" || shot === "solution" || shot === "payoff") {
  story.hasKey = true;
  story.hasPrism = true;
  if (shot === "solution" || shot === "payoff") story.prismSet = true;
  if (shot === "payoff") {
    story.rootsLoose = true;
    story.doorOpen = true;
    story.speaker = "Wren";
    story.line = "Warm rain, green light. The house remembers me kindly.";
  }
  if (shot === "solution") {
    story.speaker = "Wren";
    story.line = "The prism throws the first light straight to the bell.";
  }
  if (shot === "clue") story.hover = "rain bell";
}

function toGame(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * 1000,
    y: (event.clientY - rect.top) / rect.height * 760,
  };
}

function hotspotAt(x, y) {
  return hotspots.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h);
}

canvas.addEventListener("mousemove", (event) => {
  const { x, y } = toGame(event);
  const hit = hotspotAt(x, y);
  story.hover = hit ? hit.label : null;
  canvas.style.cursor = hit ? "pointer" : "default";
});

canvas.addEventListener("click", (event) => {
  const { x, y } = toGame(event);
  if (y > 620) {
    const verbs = ["Look", "Take", "Use"];
    verbs.forEach((verb, i) => {
      if (x >= 24 + i * 92 && x <= 106 + i * 92 && y >= 722) story.verb = verb;
    });
    if (story.hasKey && x >= 640 && x <= 744 && y >= 664) {
      story.selected = story.selected === "key" ? null : "key";
      story.verb = "Use";
    }
    if (story.hasPrism && x >= 760 && x <= 864 && y >= 664) {
      story.selected = story.selected === "prism" ? null : "prism";
      story.verb = "Use";
    }
    return;
  }
  const hit = hotspotAt(x, y);
  if (hit) {
    story.walkTo = { x: hit.standX, then: hit.id };
  } else {
    story.walkTo = { x: Math.max(60, Math.min(940, x)), then: null };
  }
});

addEventListener("keydown", (event) => {
  const verbs = { 1: "Look", 2: "Take", 3: "Use" };
  if (verbs[event.key]) story.verb = verbs[event.key];
  if (event.key === "ArrowLeft") story.walkTo = { x: Math.max(60, story.caretakerX - 120), then: null };
  if (event.key === "ArrowRight") story.walkTo = { x: Math.min(940, story.caretakerX + 120), then: null };
});

function frame(t) {
  if (story.walkTo) {
    const dx = story.walkTo.x - story.caretakerX;
    if (Math.abs(dx) < 5) {
      const then = story.walkTo.then;
      story.walkTo = null;
      if (then) useHotspot(story, then);
    } else {
      story.caretakerX += Math.sign(dx) * 4;
    }
  }
  paintScene(ctx, story, t);
  paintInterface(ctx, story);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
