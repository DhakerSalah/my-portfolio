const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(pointer: fine)").matches;
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const tags = (list) =>
  list
    .map(
      (t, i) =>
        `<span class="tag" style="animation-delay:${i * 40}ms">${esc(t)}</span>`,
    )
    .join("");
const list = (points) =>
  `<ul>${points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;

/* ---------- Render content from data.js ---------- */
$("#stats").innerHTML = DATA.stats
  .map(
    (s) =>
      `<div class="stat reveal"><b data-count="${s.value}">${s.value}</b><span>${esc(s.label)}</span></div>`,
  )
  .join("");

const timeline = (items, openFirst) =>
  items
    .map(
      (e, i) => `
  <article class="item reveal"><details ${openFirst && i === 0 ? "open" : ""}>
    <summary><small>${esc(e.date)}</small><h3>${esc(e.title)}</h3><small>${esc(e.place)}</small></summary>
    ${list(e.points)}
  </details></article>`,
    )
    .join("");
$("#experienceList").innerHTML = timeline(DATA.experience, true);
$("#internshipList").innerHTML = timeline(DATA.internships, false);

$("#educationList").innerHTML = DATA.education
  .map(
    (e) =>
      `<div class="card tilt reveal"><span class="icon">🎓</span><small class="meta">${esc(e.date)}</small><h3>${esc(e.title)}</h3><p>${esc(e.place)}</p></div>`,
  )
  .join("");

$("#certificateList").innerHTML = DATA.certificates
  .map(
    (c) =>
      `<a class="card tilt reveal" href="${esc(c.url)}" target="_blank" rel="noopener"><span class="icon">🏆</span><small class="meta">${esc(c.date)}</small><h3>${esc(c.title)}</h3><p>${esc(c.place)}</p><span class="link">See verification ↗</span></a>`,
  )
  .join("");

$("#blogList").innerHTML = DATA.blog.length
  ? DATA.blog
      .map(
        (b) =>
          `<a class="card tilt reveal" href="${esc(b.url)}"><small class="meta">${esc(b.date)}</small><h3>${esc(b.title)}</h3><p>${esc(b.summary)}</p></a>`,
      )
      .join("")
  : `<div class="card reveal"><h3>Articles coming soon</h3><p>I'm preparing posts about web and mobile development.</p></div>`;

const toolSpans = (hidden) =>
  DATA.tools
    .map((t) => `<span${hidden ? ' aria-hidden="true"' : ""}>${esc(t)}</span>`)
    .join("");
$("#toolTrack").innerHTML = toolSpans(false) + toolSpans(true); // twice for a seamless loop
$("#strengthList").innerHTML = tags(DATA.strengths);

/* ---------- Skill tabs ---------- */
function showSkills(name) {
  $("#skillList").innerHTML = tags(DATA.skills[name]);
  $$("#skillTabs .chip").forEach((b) => {
    b.classList.toggle("active", b.textContent === name);
    b.setAttribute("aria-selected", b.textContent === name);
  });
}
$("#skillTabs").innerHTML = Object.keys(DATA.skills)
  .map((n) => `<button class="chip" role="tab">${esc(n)}</button>`)
  .join("");
$("#skillTabs").addEventListener(
  "click",
  (e) => e.target.matches(".chip") && showSkills(e.target.textContent),
);
showSkills(Object.keys(DATA.skills)[0]);

/* ---------- Project filter and details ---------- */
function showProjects(type) {
  $("#projectList").innerHTML = DATA.projects
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => type === "All" || p.type === type || p.also === type)
    .map(
      (
        { p, i },
        n,
      ) => `<button class="card project tilt pop" style="animation-delay:${n * 60}ms" data-i="${i}">
      <span class="icon">${p.icon}</span><h3>${esc(p.title)}</h3><small class="meta">${esc(p.meta)}</small><p>${esc(p.summary)}</p>
      <span class="tags small">${tags(p.tech)}</span></button>`,
    )
    .join("");
  $$("#filters .chip").forEach((b) => {
    b.classList.toggle("active", b.textContent === type);
    b.setAttribute("aria-pressed", b.textContent === type);
  });
}
$("#filters").innerHTML = ["All", "Web", "Mobile"]
  .map((t) => `<button class="chip">${t}</button>`)
  .join("");
$("#filters").addEventListener(
  "click",
  (e) => e.target.matches(".chip") && showProjects(e.target.textContent),
);
showProjects("All");

const modal = $("#modal");
$("#projectList").addEventListener("click", (e) => {
  const card = e.target.closest(".project");
  if (!card) return;
  const p = DATA.projects[card.dataset.i];
  $("#modalTitle").textContent = p.title;
  $("#modalMeta").textContent = p.meta;
  $("#modalPoints").innerHTML = Object.entries(p.groups)
    .map(([name, items]) => `<h4>${esc(name)}</h4>${list(items)}`)
    .join("");
  $("#modalTech").innerHTML = tags(p.tech);
  modal.showModal();
});
$("#modalClose").onclick = () => modal.close();
modal.addEventListener("click", (e) => e.target === modal && modal.close()); // click outside

/* ---------- Theme ---------- */
const root = document.documentElement;
try {
  root.dataset.theme =
    localStorage.getItem("theme") ||
    (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
} catch {}
$("#themeBtn").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {}
};

/* ---------- Menu ---------- */
const menu = $("#menu"),
  menuBtn = $("#menuBtn");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.onclick = () => setMenu(!menu.classList.contains("open"));
menu.addEventListener(
  "click",
  (e) => e.target.tagName === "A" && setMenu(false),
);
addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

/* ---------- Scroll: progress, nav, active link, back to top ---------- */
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $("#nav").classList.toggle("scrolled", scrollY > 20);
  $("#topBtn").classList.toggle("show", scrollY > 600);
  let current = "";
  $$("main section[id]").forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
  });
  $$("#menu a").forEach((a) =>
    a.classList.toggle("active", a.hash === "#" + current),
  );
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
$("#topBtn").onclick = () =>
  scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });

/* ---------- Reveal on scroll and counters ---------- */
function count(el) {
  const end = +el.dataset.count,
    start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / 1400, 1);
    el.textContent = Math.round(end * (1 - (1 - t) ** 3));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        const num = $("[data-count]", en.target);
        if (num && !calm) count(num);
        seen.unobserve(en.target);
      }),
    { threshold: 0.1 },
  );
  $$(".reveal").forEach((el) => seen.observe(el));
} else $$(".reveal").forEach((el) => el.classList.add("in"));

/* ---------- Typing effect ---------- */
if (!calm) {
  const out = $("#typed");
  let word = 0,
    len = DATA.roles[0].length,
    deleting = true;
  const type = () => {
    const text = DATA.roles[word];
    len += deleting ? -1 : 1;
    out.textContent = text.slice(0, len);
    let wait = deleting ? 40 : 70; // deleting speed : typing speed, per letter
    if (!deleting && len === text.length) {
      // pause on the full title
      deleting = true;
      wait = 1200;
    } else if (deleting && len === 0) {
      // pause before the next one
      deleting = false;
      word = (word + 1) % DATA.roles.length;
      wait = 200;
    }
    setTimeout(type, wait);
  };
  setTimeout(type, 1200); // delay before the animation starts
}

/* ---------- Mouse effects: glow, 3D tilt, magnetic buttons ---------- */
if (fine && !calm) {
  addEventListener(
    "pointermove",
    (e) =>
      ($("#glow").style.transform =
        `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`),
  );
  document.addEventListener("pointermove", (e) => {
    const t = e.target.closest(".tilt.in, .tilt.pop");
    if (!t) return;
    const r = t.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    t.style.animation = "none";
    t.style.opacity = 1;
    t.style.transition = "transform .1s";
    t.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
  });
  document.addEventListener("pointerout", (e) => {
    const t = e.target.closest(".tilt");
    if (t && !t.contains(e.relatedTarget)) t.style.transform = "";
  });
  $$(".magnetic").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });
}

/* ---------- Particle background ---------- */
(function particles() {
  const canvas = $("#particles"),
    ctx = canvas.getContext("2d");
  let w,
    h,
    dots,
    visible = true,
    mouse = { x: -999, y: -999 };
  function resize() {
    const ratio = devicePixelRatio || 1;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    dots = Array.from({ length: Math.min(90, Math.floor(w / 14)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    }));
    draw();
  }
  function line(a, b, max) {
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (d > max) return;
    ctx.globalAlpha = (1 - d / max) * 0.4;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = ctx.strokeStyle = getComputedStyle(root)
      .getPropertyValue("--accent")
      .trim();
    dots.forEach((d, i) => {
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.8, 0, 7);
      ctx.fill();
      for (let j = i + 1; j < dots.length; j++) line(d, dots[j], 120);
      line(d, mouse, 180);
    });
  }
  function loop() {
    if (visible) {
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
      });
      draw();
    }
    requestAnimationFrame(loop);
  }
  let lastWidth;
  addEventListener("resize", () => {
    if (innerWidth !== lastWidth) {
      lastWidth = innerWidth;
      resize();
    }
  });
  $("#home").addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  $("#home").addEventListener(
    "pointerleave",
    () => (mouse = { x: -999, y: -999 }),
  );
  new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(
    canvas,
  );
  lastWidth = innerWidth;
  resize();
  if (!calm) loop();
})();

/* ---------- Terminal ---------- */
const go = (id) => () => {
  $(id).scrollIntoView();
  return "Scrolling to " + id.slice(1) + "...";
};
const commands = {
  help: () =>
    "Commands: about, skills, experience, projects, education, certificates, contact, cv, theme, clear",
  about: () =>
    "Dhaker SALAH, software engineer based in Tunis. Available for freelancing.",
  skills: () =>
    Object.entries(DATA.skills)
      .map(([k, v]) => `${k}: ${v.join(", ")}`)
      .join("\n"),
  experience: () =>
    DATA.experience.map((e) => `${e.date}  ${e.place}`).join("\n"),
  projects: go("#projects"),
  education: go("#education"),
  certificates: go("#certificates"),
  contact: () => "Email: dhakersalah15@gmail.com\nWhatsApp: +216 55 635 707",
  cv: () => {
    open("assets/cv/CV-DHAKER_SALAH-EN.pdf", "_blank", "noopener");
    return "Opening CV...";
  },
  theme: () => {
    $("#themeBtn").click();
    return "Theme switched.";
  },
};
const termOut = $("#termOut");
function print(text, cls) {
  const line = document.createElement("div");
  line.textContent = text;
  if (cls) line.className = cls;
  termOut.append(line);
  termOut.scrollTop = termOut.scrollHeight;
}
function run(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  if (cmd === "clear") {
    termOut.textContent = "";
    return;
  }
  print("$ " + cmd, "cmd");
  print(
    Object.hasOwn(commands, cmd)
      ? commands[cmd]()
      : `Unknown command: ${cmd}. Type help.`,
  );
}
print("Welcome. Type a command or tap one below.");
$("#termForm").addEventListener("submit", (e) => {
  e.preventDefault();
  run($("#termInput").value);
  $("#termInput").value = "";
});
$("#termChips").innerHTML = [
  "help",
  "skills",
  "experience",
  "projects",
  "contact",
]
  .map((c) => `<button type="button">${c}</button>`)
  .join("");
$("#termChips").addEventListener(
  "click",
  (e) => e.target.tagName === "BUTTON" && run(e.target.textContent),
);

/* ---------- Copy email ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}
$(".copy").addEventListener("click", async (e) => {
  const text = e.currentTarget.dataset.copy;
  try {
    await navigator.clipboard.writeText(text);
    toast("Email copied");
  } catch {
    toast("Copy failed: " + text);
  }
});

/* ---------- Contact form: opens the visitor's email app ---------- */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
  location.href = `mailto:dhakersalah15@gmail.com?subject=${encodeURIComponent(f.get("subject"))}&body=${encodeURIComponent(body)}`;
  $("#formStatus").textContent =
    "Your email app should open with the message ready. Press send there. If nothing opens, write to dhakersalah15@gmail.com.";
});

$("#year").textContent = new Date().getFullYear();
