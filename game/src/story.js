// The rain-house puzzle: every step is taught by the scene itself.
// Key under the sundial, prism sleeping in the bell, first light
// through the prism wakes the bell, the bell loosens the roots.
export function newStory() {
  return {
    verb: "Look",
    selected: null,
    hasKey: false,
    hasPrism: false,
    prismSet: false,
    rootsLoose: false,
    doorOpen: false,
    caretakerX: 470,
    walkTo: null,
    hover: null,
    line: "The bell only answers the first light.",
    speaker: "Wren, caretaker",
  };
}

export const hotspots = [
  { id: "sundial", label: "stone sundial", x: 150, y: 470, w: 150, h: 120, standX: 300 },
  { id: "bell", label: "rain bell", x: 700, y: 300, w: 130, h: 170, standX: 665 },
  { id: "door", label: "root-wrapped door", x: 430, y: 250, w: 150, h: 320, standX: 505 },
];

export function say(story, speaker, line) {
  story.speaker = speaker;
  story.line = line;
}

export function useHotspot(story, id) {
  const verb = story.verb;
  if (id === "sundial") {
    if (story.selected === "prism" && !story.prismSet) {
      story.prismSet = true;
      story.selected = null;
      say(story, "Wren", "The prism drinks the first light and throws it at the bell.");
    } else if (!story.hasKey && verb !== "Look") {
      story.hasKey = true;
      say(story, "Wren", "A brass key, hidden where the shadow sleeps. Taken.");
    } else if (story.prismSet) {
      say(story, "Wren", "Light runs from the prism straight to the rain bell.");
    } else {
      say(story, "Wren", "The sundial points at dawn. Something glints under its shadow.");
    }
  } else if (id === "bell") {
    if (story.prismSet && !story.rootsLoose) {
      story.rootsLoose = true;
      say(story, "The rain bell", "One clear note. The roots sigh and loosen from the door.");
    } else if (!story.hasPrism && verb !== "Look") {
      story.hasPrism = true;
      say(story, "Wren", "A glass prism was sleeping inside the bell. Taken.");
    } else if (story.rootsLoose) {
      say(story, "Wren", "It rang for the first light. It can rest now.");
    } else {
      say(story, "Wren", "The bell only answers the first light. Something glints inside it.");
    }
  } else if (id === "door") {
    if (story.doorOpen) {
      say(story, "Wren", "Warm rain, green light. The house remembers me kindly.");
    } else if (story.selected === "key" && story.rootsLoose) {
      story.doorOpen = true;
      story.selected = null;
      say(story, "Wren", "The brass key turns like it never forgot my hand.");
    } else if (story.selected === "key") {
      say(story, "Wren", "The key fits, but the roots hold the door shut.");
    } else if (story.rootsLoose) {
      say(story, "Wren", "The roots are loose. Now it only needs its key.");
    } else {
      say(story, "Wren", "Roots wrap the door. It remembers rain, and it is waiting.");
    }
  }
}
