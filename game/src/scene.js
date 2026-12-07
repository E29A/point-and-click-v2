// Painted conservatory at blue hour: glasshouse, rain, warm light.
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function paintScene(ctx, story, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 620);
  sky.addColorStop(0, story.doorOpen ? "#3d5a80" : "#1d2b4f");
  sky.addColorStop(0.6, "#33507a");
  sky.addColorStop(1, "#5b7a8c");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1000, 620);

  // distant roofs and chimneys
  ctx.fillStyle = "#16223d";
  ctx.beginPath();
  ctx.moveTo(0, 430); ctx.lineTo(120, 350); ctx.lineTo(260, 430);
  ctx.lineTo(760, 430); ctx.lineTo(880, 345); ctx.lineTo(1000, 430);
  ctx.lineTo(1000, 620); ctx.lineTo(0, 620); ctx.closePath(); ctx.fill();

  // glasshouse dome with warm panes
  const glow = ctx.createRadialGradient(505, 380, 40, 505, 380, 340);
  glow.addColorStop(0, story.doorOpen ? "#ffe9b0" : "#f7c873");
  glow.addColorStop(1, "#f7c87300");
  ctx.fillStyle = glow;
  ctx.fillRect(140, 40, 730, 580);
  ctx.fillStyle = "#2c4a6e";
  ctx.beginPath();
  ctx.moveTo(300, 570); ctx.lineTo(300, 330);
  ctx.quadraticCurveTo(505, 120, 710, 330); ctx.lineTo(710, 570);
  ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.clip();
  const pane = ctx.createLinearGradient(0, 150, 0, 570);
  pane.addColorStop(0, "#8fb6c9");
  pane.addColorStop(0.5, story.doorOpen ? "#ffd98a" : "#e8a95c");
  pane.addColorStop(1, "#7a4a3a");
  ctx.fillStyle = pane;
  ctx.fillRect(300, 120, 410, 450);
  // plants silhouettes inside
  ctx.strokeStyle = "#274435";
  ctx.lineWidth = 7;
  for (let i = 0; i < 9; i++) {
    const x = 330 + i * 44;
    ctx.beginPath();
    ctx.moveTo(x, 570);
    ctx.quadraticCurveTo(x + 18, 430, x - 8 + (i % 3) * 14, 350 - (i % 4) * 26);
    ctx.stroke();
  }
  ctx.restore();
  // dome ribs
  ctx.strokeStyle = "#d9e6ee";
  ctx.lineWidth = 4;
  for (let i = 0; i <= 6; i++) {
    const x = 300 + i * 68;
    ctx.beginPath();
    ctx.moveTo(x, 570); ctx.lineTo(x, 330 - Math.sin(i / 6 * Math.PI) * 120);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(300, 570); ctx.lineTo(300, 330);
  ctx.quadraticCurveTo(505, 120, 710, 330); ctx.lineTo(710, 570);
  ctx.stroke();

  // wet ground with puddle reflections
  ctx.fillStyle = "#22384f";
  ctx.fillRect(0, 570, 1000, 50);
  ctx.fillStyle = "#f7c87355";
  for (const [x, w] of [[180, 130], [430, 180], [700, 120]]) {
    ctx.beginPath(); ctx.ellipse(x, 596, w / 2, 9, 0, 0, Math.PI * 2); ctx.fill();
  }

  paintSundial(ctx, story);
  paintBell(ctx, story, t);
  paintDoor(ctx, story);
  if (story.prismSet) paintLightBeam(ctx, t);
  paintCaretaker(ctx, story, t);
  paintRain(ctx, t);
}

function paintSundial(ctx, story) {
  ctx.fillStyle = "#8d99ae";
  ctx.fillRect(205, 520, 44, 55);
  ctx.beginPath(); ctx.ellipse(227, 515, 72, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#c3cedd"; ctx.fill();
  ctx.strokeStyle = "#5a6a82"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(227, 515); ctx.lineTo(255, 478); ctx.lineTo(227, 515); ctx.stroke();
  if (!story.hasKey) {
    ctx.fillStyle = "#e8b64c";
    ctx.beginPath(); ctx.arc(282, 548, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(286, 545, 22, 5);
  }
  if (story.prismSet) {
    ctx.fillStyle = "#bfe9ff";
    ctx.beginPath();
    ctx.moveTo(227, 462); ctx.lineTo(248, 502); ctx.lineTo(206, 502);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.stroke();
  }
}

function paintBell(ctx, story, t) {
  ctx.strokeStyle = "#3a2e28"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(735, 470); ctx.lineTo(735, 300); ctx.lineTo(820, 300); ctx.lineTo(820, 470); ctx.stroke();
  const sway = story.rootsLoose ? Math.sin(t / 300) * 0.06 : 0;
  ctx.save();
  ctx.translate(777, 305); ctx.rotate(sway);
  const bellGrad = ctx.createLinearGradient(-40, 0, 40, 0);
  bellGrad.addColorStop(0, "#8a6a2f"); bellGrad.addColorStop(0.5, "#e8c46a"); bellGrad.addColorStop(1, "#7a5a28");
  ctx.fillStyle = bellGrad;
  ctx.beginPath();
  ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-42, 60, -46, 105);
  ctx.lineTo(46, 105); ctx.quadraticCurveTo(42, 60, 14, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(-50, 105, 100, 12);
  ctx.beginPath(); ctx.arc(0, 132, 11, 0, Math.PI * 2); ctx.fill();
  if (!story.hasPrism) {
    ctx.fillStyle = "#bfe9ff";
    ctx.beginPath(); ctx.moveTo(0, 78); ctx.lineTo(15, 104); ctx.lineTo(-15, 104); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function paintDoor(ctx, story) {
  ctx.fillStyle = story.doorOpen ? "#ffe2a0" : "#4a3226";
  rr(ctx, 445, 300, 120, 272, 58); ctx.fill();
  ctx.strokeStyle = "#2e1f18"; ctx.lineWidth = 5; ctx.stroke();
  if (!story.doorOpen) {
    ctx.strokeStyle = "#5d4030"; ctx.lineWidth = 3;
    for (let i = 1; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(445 + i * 30, 320); ctx.lineTo(445 + i * 30, 565); ctx.stroke();
    }
    ctx.fillStyle = "#e8b64c";
    ctx.beginPath(); ctx.arc(545, 445, 8, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = "#3f7a4d";
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.ellipse(470 + i * 13, 545 - (i % 3) * 22, 16, 30, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // roots
  ctx.strokeStyle = story.rootsLoose ? "#6a7a52" : "#3d5a34";
  ctx.lineWidth = 8; ctx.lineCap = "round";
  const sag = story.rootsLoose ? 46 : 0;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(430 + i * 8, 572);
    ctx.quadraticCurveTo(455 + i * 22, 470 + sag, 470 + i * 18, 330 + i * 26 + sag);
    ctx.stroke();
  }
}

function paintLightBeam(ctx, t) {
  const a = 0.55 + Math.sin(t / 240) * 0.15;
  ctx.strokeStyle = `rgba(255,236,170,${a})`;
  ctx.lineWidth = 9; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(238, 478); ctx.lineTo(762, 372); ctx.stroke();
  ctx.strokeStyle = `rgba(255,255,255,${a})`;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(238, 478); ctx.lineTo(762, 372); ctx.stroke();
}

function paintCaretaker(ctx, story, t) {
  const x = story.caretakerX;
  const bob = story.walkTo ? Math.abs(Math.sin(t / 130)) * 4 : 0;
  const y = 572 - bob;
  ctx.fillStyle = "#00000044";
  ctx.beginPath(); ctx.ellipse(x, 576, 30, 7, 0, 0, Math.PI * 2); ctx.fill();
  // coat
  ctx.fillStyle = "#b8543f";
  ctx.beginPath();
  ctx.moveTo(x - 20, y); ctx.lineTo(x - 13, y - 78); ctx.lineTo(x + 13, y - 78); ctx.lineTo(x + 20, y);
  ctx.closePath(); ctx.fill();
  // scarf + head + hat
  ctx.fillStyle = "#e8c46a"; ctx.fillRect(x - 14, y - 88, 28, 10);
  ctx.fillStyle = "#f0c8a0";
  ctx.beginPath(); ctx.arc(x, y - 98, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#33507a";
  ctx.beginPath(); ctx.arc(x, y - 104, 15, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 20, y - 106, 40, 5);
  // lantern in hand
  ctx.strokeStyle = "#2e1f18"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 16, y - 62); ctx.lineTo(x + 30, y - 48); ctx.stroke();
  ctx.fillStyle = "#ffd98a";
  rr(ctx, x + 22, y - 50, 16, 20, 3); ctx.fill();
  ctx.strokeStyle = "#8a6a2f"; ctx.lineWidth = 2; ctx.stroke();
}

function paintRain(ctx, t) {
  ctx.strokeStyle = "rgba(190,220,240,0.45)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 130; i++) {
    const x = (i * 83 + (t / 9) % 83) % 1020 - 10;
    const y = (i * 57 + (t / 4) % 640) % 640;
    ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 17);
  }
  ctx.stroke();
}

export function paintInterface(ctx, story) {
  ctx.fillStyle = "#141d2e";
  ctx.fillRect(0, 620, 1000, 140);
  ctx.strokeStyle = "#3d5a80"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 620); ctx.lineTo(1000, 620); ctx.stroke();
  // title
  ctx.fillStyle = "#f2e3c2";
  ctx.font = "600 21px Georgia, serif";
  ctx.fillText("The House That Remembers Rain", 24, 652);
  // dialogue
  ctx.fillStyle = "#e8c46a";
  ctx.font = "600 15px Georgia, serif";
  ctx.fillText(story.speaker, 24, 682);
  ctx.fillStyle = "#eef3f8";
  ctx.font = "italic 19px Georgia, serif";
  ctx.fillText("\u201C" + story.line + "\u201D", 24, 708);
  // verbs
  const verbs = ["Look", "Take", "Use"];
  verbs.forEach((verb, i) => {
    const x = 24 + i * 92;
    ctx.fillStyle = story.verb === verb ? "#e8c46a" : "#24334d";
    rr(ctx, x, 722, 82, 30, 8); ctx.fill();
    ctx.fillStyle = story.verb === verb ? "#1d2b4f" : "#cfe0ee";
    ctx.font = "600 15px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(verb, x + 41, 742);
    ctx.textAlign = "left";
  });
  // inventory strip
  ctx.fillStyle = "#cfe0ee";
  ctx.font = "600 14px Georgia, serif";
  ctx.fillText("Inventory", 640, 652);
  paintItem(ctx, 640, 664, "key", story.hasKey, story.selected === "key");
  paintItem(ctx, 760, 664, "prism", story.hasPrism, story.selected === "prism");
  if (story.hover) {
    ctx.fillStyle = "#ffe9b0";
    ctx.font = "600 16px Georgia, serif";
    ctx.textAlign = "right";
    ctx.fillText(story.hover, 976, 652);
    ctx.textAlign = "left";
  }
}

function paintItem(ctx, x, y, kind, owned, selected) {
  ctx.fillStyle = selected ? "#e8c46a" : "#24334d";
  rr(ctx, x, y, 104, 72, 10); ctx.fill();
  ctx.strokeStyle = selected ? "#fff2cf" : "#3d5a80"; ctx.lineWidth = 2; ctx.stroke();
  if (!owned) {
    ctx.fillStyle = "#5a6a82";
    ctx.font = "italic 14px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("empty", x + 52, y + 42);
    ctx.textAlign = "left";
    return;
  }
  if (kind === "key") {
    ctx.strokeStyle = "#8a6a2f"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(x + 34, y + 30, 13, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 45, y + 38); ctx.lineTo(x + 76, y + 38); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 68, y + 38); ctx.lineTo(x + 68, y + 50); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 78, y + 38); ctx.lineTo(x + 78, y + 52); ctx.stroke();
  } else {
    ctx.fillStyle = "#bfe9ff";
    ctx.beginPath();
    ctx.moveTo(x + 52, y + 12); ctx.lineTo(x + 76, y + 48); ctx.lineTo(x + 28, y + 48);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.fillStyle = selected ? "#1d2b4f" : "#cfe0ee";
  ctx.font = "600 14px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(kind === "key" ? "brass key" : "glass prism", x + 52, y + 66);
  ctx.textAlign = "left";
}
