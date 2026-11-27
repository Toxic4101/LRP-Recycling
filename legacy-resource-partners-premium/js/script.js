"use strict";

/* Searchable accepted-material directory. */
const materials = [
  ["Aluminium & Tin Cans", "Metals", "Rinsed food tins, beverage cans, pet food tins"],
  ["Glass Bottles", "Flint / Amber Glass", "Wine bottles, beer bottles, soft drink glass"],
  ["Plastic Bottles (PET/HDPE)", "Code 1 & 2", "Water bottles, soda bottles, milk jugs, detergent"],
  ["Rigid Plastic Containers", "Code 4 & 5", "Yoghurt tubs, ice-cream tubs, cosmetic bottles"],
  ["Corrugated Cardboard", "Kraft / Fluted", "Flattened delivery cartons, appliance boxes"],
  ["Paper & Newsprint", "Fibre Grade A", "Magazines, newspapers, office paper, envelopes"],
  ["Food & Pantry Jars", "Clear Container Glass", "Preserve jars, coffee jars, condiment jars"],
  ["Liquid Cartons (Tetra Pak)", "Aseptic Composite", "Juice cartons, long-life milk cartons"],
  ["Clean Steel & Dry Tins", "Ferrous Metals", "Dry paint tins, decorative biscuit tins, tea tins"],
  ["Plastic Buckets & Pails", "Heavy Polypropylene", "Storage tubs, utility buckets, plastic crates"],
  ["Clean Plastic Wrap & Film", "LDPE Film", "Pallet shrink wrap, clean bubble wrap, air pillows"],
  ["Dry Clean Recyclables", "Mixed Dry Stream", "Clean metals, mixed recyclable domestic packaging"]
];

const materialGrid = document.getElementById("material-grid");
const materialSearch = document.getElementById("material-search");
const noResults = document.getElementById("no-results");

function renderMaterials(query = "") {
  if (!materialGrid) return;
  const term = query.trim().toLocaleLowerCase();
  const filtered = materials.filter(item => item.join(" ").toLocaleLowerCase().includes(term));
  materialGrid.replaceChildren();
  filtered.forEach(([name, grade, details]) => {
    const card = document.createElement("article");
    card.className = "card material-card";
    const category = document.createElement("span");
    category.className = "grade";
    category.textContent = grade;
    const heading = document.createElement("h3");
    heading.textContent = name;
    const description = document.createElement("p");
    description.textContent = details;
    const accepted = document.createElement("span");
    accepted.className = "accepted";
    accepted.textContent = "✓ Verified Stream Accepted";
    card.append(category, heading, description, accepted);
    materialGrid.append(card);
  });
  if (noResults) noResults.hidden = filtered.length !== 0;
}

renderMaterials();
materialSearch?.addEventListener("input", event => renderMaterials(event.target.value));

/* Accessible mobile navigation. */
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.getElementById("navigation");
menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});
navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  if (menuButton) menuButton.textContent = "☰";
}));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation?.classList.contains("open")) {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.focus();
    if (menuButton) menuButton.textContent = "☰";
  }
});

/* Static-form handoff: validates locally, then opens the chosen contact app. */
const requestForm = document.getElementById("request-form");
const formError = document.getElementById("form-error");
requestForm?.addEventListener("submit", event => {
  event.preventDefault();
  if (formError) formError.textContent = "";
  if (!requestForm.reportValidity()) return;
  const data = new FormData(requestForm);
  const value = key => String(data.get(key) || "").trim();
  const name = value("name");
  const phone = value("phone");
  const address = value("address");
  if (!name || !phone || !address) {
    if (formError) formError.textContent = "Please complete your name, phone number and address.";
    return;
  }
  const message = [
    "Hello Legacy Resource Partners, I would like to request a free 210L recycling drum.",
    "", `Name: ${name}`, `Phone / WhatsApp: ${phone}`,
    `Email: ${value("email") || "Not supplied"}`,
    `Request type: ${value("type")}`, `Address / Area: ${address}`,
    `Additional details: ${value("details") || "None"}`
  ].join("\n");
  const encoded = encodeURIComponent(message);
  const routes = {
    "wa-armand": () => window.open(`https://wa.me/27735366708?text=${encoded}`, "_blank", "noopener,noreferrer"),
    "wa-braam": () => window.open(`https://wa.me/27794196204?text=${encoded}`, "_blank", "noopener,noreferrer"),
    "call-armand": () => { window.location.href = "tel:+27735366708"; },
    "call-braam": () => { window.location.href = "tel:+27794196204"; },
    "email": () => { window.location.href = `mailto:legacyresourcepartners@outlook.com?subject=${encodeURIComponent("Free 210L Recycling Drum Request")}&body=${encoded}`; }
  };
  const selected = value("contact");
  if (routes[selected]) routes[selected]();
  else if (formError) formError.textContent = "Please select a contact method.";
});

/* Premium interactive DNA helix. Native Canvas only; no libraries or image assets. */
(() => {
  const canvas = document.getElementById("dna-background");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarsePointer = window.matchMedia("(pointer: coarse)");
  const TAU = Math.PI * 2;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let raf = 0;
  let lastFrame = 0;
  let elapsed = 0;
  let points = [];
  let particles = [];
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;
  let visible = !document.hidden;
  let staticDrawn = false;

  const random = (min, max) => min + Math.random() * (max - min);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.2 : 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particleCount = width < 700 ? 22 : width < 1100 ? 34 : 48;
    particles = Array.from({ length: particleCount }, () => ({
      x: random(0, width),
      y: random(0, height),
      radius: random(0.6, 1.8),
      speed: random(0.035, 0.16),
      drift: random(-0.12, 0.12),
      phase: random(0, TAU),
      gold: Math.random() > 0.58
    }));
    points = [];
    staticDrawn = false;
    if (reducedMotion.matches) render(0, true);
  }

  function getGeometry(time) {
    const mobile = width < 700;
    const tablet = width >= 700 && width < 1100;
    const centerX = width * 0.5 + pointerX * (mobile ? 8 : 17);
    const centerY = height * 0.5 + pointerY * (mobile ? 5 : 10);
    const amplitude = Math.min(width * (mobile ? 0.34 : tablet ? 0.29 : 0.255), mobile ? 154 : 330);
    const helixHeight = Math.min(height * (mobile ? 0.78 : 0.94), mobile ? 690 : 1050);
    const top = centerY - helixHeight * 0.5;
    const step = mobile ? 13 : 11;
    const pitch = mobile ? 118 : 142;
    const phase = time * (reducedMotion.matches ? 0.00008 : 0.00042) + pointerX * 0.12;
    const yaw = 1 + Math.sin(time * 0.00019) * 0.055;
    const result = [];

    for (let y = -12; y <= helixHeight + 12; y += step) {
      const angle = (y / pitch) * TAU + phase;
      const wave = Math.sin(angle);
      const depth = Math.cos(angle);
      const xOffset = wave * amplitude * yaw;
      const drift = Math.sin(y * 0.006 + time * 0.00024) * (mobile ? 3 : 6);
      result.push({
        x1: centerX + xOffset + drift,
        x2: centerX - xOffset - drift,
        y: top + y,
        depth,
        front: depth > 0,
        angle
      });
    }
    return { result, centerX, centerY, amplitude, top, helixHeight };
  }

  function drawAmbientGlow(geometry) {
    const { centerX, centerY, amplitude, helixHeight } = geometry;
    const glowRadius = Math.max(amplitude * 2.5, Math.min(width, height) * 0.48);
    const blue = ctx.createRadialGradient(centerX, centerY, 8, centerX, centerY, glowRadius);
    blue.addColorStop(0, "rgba(35, 91, 143, 0.20)");
    blue.addColorStop(0.42, "rgba(22, 61, 101, 0.105)");
    blue.addColorStop(1, "rgba(7, 17, 31, 0)");
    ctx.fillStyle = blue;
    ctx.fillRect(0, 0, width, height);

    const gold = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.min(amplitude * 1.65, helixHeight * 0.6));
    gold.addColorStop(0, "rgba(201, 168, 76, 0.075)");
    gold.addColorStop(1, "rgba(201, 168, 76, 0)");
    ctx.fillStyle = gold;
    ctx.fillRect(0, 0, width, height);
  }

  function drawParticles(time) {
    particles.forEach((particle, index) => {
      if (!reducedMotion.matches) {
        particle.y -= particle.speed;
        particle.x += particle.drift + Math.sin(time * 0.00035 + particle.phase) * 0.08;
      }
      if (particle.y < -8) {
        particle.y = height + 8;
        particle.x = random(0, width);
      }
      if (particle.x < -8) particle.x = width + 8;
      if (particle.x > width + 8) particle.x = -8;

      const pulse = 0.55 + Math.sin(time * 0.0011 + particle.phase + index) * 0.22;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius * (1 + pulse * 0.25), 0, TAU);
      ctx.fillStyle = particle.gold
        ? `rgba(226, 193, 115, ${0.16 + pulse * 0.22})`
        : `rgba(111, 169, 215, ${0.12 + pulse * 0.19})`;
      ctx.shadowColor = particle.gold ? "rgba(219,181,95,.55)" : "rgba(75,145,205,.45)";
      ctx.shadowBlur = 7;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
  }

  function drawStrand(key, time, isGold) {
    ctx.beginPath();
    points.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point[key], point.y);
      else ctx.lineTo(point[key], point.y);
    });
    const gradient = ctx.createLinearGradient(0, points[0]?.y || 0, 0, points[points.length - 1]?.y || height);
    if (isGold) {
      gradient.addColorStop(0, "rgba(177, 139, 53, .28)");
      gradient.addColorStop(0.48, "rgba(244, 211, 130, .88)");
      gradient.addColorStop(1, "rgba(177, 139, 53, .32)");
    } else {
      gradient.addColorStop(0, "rgba(60, 112, 161, .28)");
      gradient.addColorStop(0.48, "rgba(132, 190, 232, .82)");
      gradient.addColorStop(1, "rgba(60, 112, 161, .30)");
    }
    ctx.strokeStyle = gradient;
    ctx.lineWidth = width < 700 ? 2.15 : 2.8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = isGold ? "rgba(219, 177, 83, .72)" : "rgba(74, 151, 211, .65)";
    ctx.shadowBlur = width < 700 ? 10 : 17;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // A fine inner highlight gives each strand a glass-fibre finish.
    ctx.beginPath();
    points.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point[key] - 0.7, point.y);
      else ctx.lineTo(point[key] - 0.7, point.y);
    });
    ctx.strokeStyle = isGold ? "rgba(255, 235, 177, .26)" : "rgba(204, 232, 255, .22)";
    ctx.lineWidth = 0.75;
    ctx.stroke();
  }

  function drawRungs(time) {
    const pulsePosition = ((time * 0.00011) % 1) * points.length;
    points.forEach((point, index) => {
      if (index % 2 !== 0) return;
      const alpha = point.front ? 0.48 : 0.18;
      const pulseDistance = Math.abs(index - pulsePosition);
      const energy = Math.max(0, 1 - Math.min(pulseDistance, points.length - pulseDistance) / 8);
      const gradient = ctx.createLinearGradient(point.x1, point.y, point.x2, point.y);
      gradient.addColorStop(0, `rgba(219, 178, 88, ${alpha + energy * 0.28})`);
      gradient.addColorStop(0.5, `rgba(118, 167, 205, ${alpha * 0.72 + energy * 0.2})`);
      gradient.addColorStop(1, `rgba(219, 178, 88, ${alpha + energy * 0.28})`);
      ctx.beginPath();
      ctx.moveTo(point.x1, point.y);
      ctx.lineTo(point.x2, point.y);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = energy > 0.72 ? 2.1 : point.front ? 1.35 : 0.8;
      ctx.shadowColor = energy > 0.35 ? "rgba(229, 190, 103, .75)" : "transparent";
      ctx.shadowBlur = energy * 13;
      ctx.stroke();
      ctx.shadowBlur = 0;

      [point.x1, point.x2].forEach((x, side) => {
        const radius = (point.front ? 3.1 : 2.0) + energy * 1.15;
        const goldNode = side === 0;
        ctx.beginPath();
        ctx.arc(x, point.y, radius + (energy > 0.4 ? 2.4 : 0), 0, TAU);
        ctx.fillStyle = goldNode
          ? `rgba(229, 190, 105, ${0.07 + energy * 0.12})`
          : `rgba(111, 174, 220, ${0.06 + energy * 0.12})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, point.y, radius, 0, TAU);
        ctx.fillStyle = goldNode
          ? `rgba(244, 211, 137, ${0.30 + (point.front ? 0.45 : 0.15) + energy * 0.2})`
          : `rgba(145, 198, 235, ${0.24 + (point.front ? 0.4 : 0.13) + energy * 0.18})`;
        ctx.shadowColor = goldNode ? "rgba(232, 190, 101, .85)" : "rgba(91, 166, 222, .8)";
        ctx.shadowBlur = point.front ? 12 + energy * 8 : 5;
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    });
  }

  function render(time, forceStatic = false) {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    const geometry = getGeometry(time);
    points = geometry.result;
    drawAmbientGlow(geometry);
    drawParticles(time);

    // The rear strand and links are drawn first to create a convincing depth order.
    drawStrand("x2", time, false);
    drawRungs(time);
    drawStrand("x1", time, true);

    // Soft glass-like orbital arcs add depth without competing with page content.
    const { centerX, centerY, amplitude } = geometry;
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(-0.12 + pointerX * 0.025);
    ctx.beginPath();
    ctx.ellipse(0, 0, amplitude * 1.42, Math.min(height * 0.39, 420), 0, 0, TAU);
    ctx.strokeStyle = "rgba(111, 159, 196, .055)";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 12]);
    ctx.stroke();
    ctx.restore();

    if (forceStatic) staticDrawn = true;
  }

  function animate(time) {
    raf = 0;
    if (!visible || document.hidden) return;
    const frameInterval = 1000 / 60;
    if (time - lastFrame >= frameInterval) {
      const delta = lastFrame ? Math.min(time - lastFrame, 40) : 16;
      elapsed += delta;
      lastFrame = time;
      const isMobile = width < 700;
      pointerX += (targetX - pointerX) * (isMobile ? 0.045 : 0.065);
      pointerY += (targetY - pointerY) * (isMobile ? 0.045 : 0.065);
      render(elapsed);
    }
    raf = requestAnimationFrame(animate);
  }

  function start() {
    if (reducedMotion.matches) {
      cancelAnimationFrame(raf);
      if (!staticDrawn) render(0, true);
      return;
    }
    if (visible && !document.hidden && !raf) {
      lastFrame = 0;
      raf = requestAnimationFrame(animate);
    }
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  canvas.addEventListener("pointermove", event => {
    if (coarsePointer.matches) return;
    targetX = clamp((event.clientX / Math.max(width, 1) - 0.5) * 2, -1, 1);
    targetY = clamp((event.clientY / Math.max(height, 1) - 0.5) * 2, -1, 1);
  }, { passive: true });
  window.addEventListener("pointermove", event => {
    if (coarsePointer.matches) return;
    targetX = clamp((event.clientX / Math.max(width, 1) - 0.5) * 2, -1, 1);
    targetY = clamp((event.clientY / Math.max(height, 1) - 0.5) * 2, -1, 1);
  }, { passive: true });
  window.addEventListener("pointerleave", () => { targetX = 0; targetY = 0; }, { passive: true });
  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    visible = !document.hidden;
    if (visible) start(); else stop();
  });
  reducedMotion.addEventListener?.("change", () => {
    staticDrawn = false;
    stop();
    start();
  });

  resize();
  start();
})();


/* Organic pollinator flight: gentle orbit around the DNA with pointer response. */
(() => {
  const bee = document.getElementById("bee-flight");
  if (!bee) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(pointer: coarse)");
  let w = window.innerWidth, h = window.innerHeight;
  let px = 0, py = 0, tx = 0, ty = 0;
  let start = performance.now(), lastTurn = 0, turnX = 0, turnY = 0;
  let raf = 0, paused = document.hidden;
  const rand = (a,b) => a + Math.random() * (b-a);
  function resize(){ w=window.innerWidth; h=window.innerHeight; }
  function pointer(e){ if(coarse.matches) return; tx=(e.clientX/w-.5)*22; ty=(e.clientY/h-.5)*16; }
  function frame(now){
    raf=0; if(paused || reduced.matches) return;
    const t=(now-start)/1000;
    if(now-lastTurn>rand(4200,7600)){ turnX=rand(-24,24); turnY=rand(-18,18); lastTurn=now; }
    px += (tx-px)*.018; py += (ty-py)*.018;
    const orbitX=Math.cos(t*.31)*Math.min(w*.16,190);
    const orbitY=Math.sin(t*.47)*Math.min(h*.10,88);
    const x=orbitX+turnX+px;
    const y=orbitY+turnY+py;
    const tilt=Math.sin(t*.42)*7 + (turnX*.08);
    const scale=1+Math.sin(t*1.8)*.025;
    bee.style.transform=`translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), 0) rotate(${tilt}deg) scale(${scale})`;
    raf=requestAnimationFrame(frame);
  }
  function startLoop(){ if(!reduced.matches && !paused && !raf) raf=requestAnimationFrame(frame); }
  function stopLoop(){ if(raf) cancelAnimationFrame(raf); raf=0; }
  window.addEventListener("pointermove",pointer,{passive:true});
  window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",()=>{paused=document.hidden;if(paused)stopLoop();else startLoop();});
  reduced.addEventListener?.("change",()=>{stopLoop();if(reduced.matches)bee.style.display="none";else{bee.style.display="block";startLoop();}});
  bee.addEventListener("pointerenter",()=>bee.classList.add("is-hovered"));
  resize(); startLoop();
})();
