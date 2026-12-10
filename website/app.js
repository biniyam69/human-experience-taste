const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    mainNav.classList.toggle("is-open", !expanded);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const form = document.querySelector("#brief-form");
const output = document.querySelector("#brief-output");
const briefText = document.querySelector("#brief-text");
const copyBrief = document.querySelector("#copy-brief");
const copyStatus = document.querySelector("#copy-status");

const directions = {
  "Calm, clear, and reassuring": [
    "Use a quiet hierarchy, concise language, steady feedback, and generous breathing room.",
    "Avoid urgency, dense information, surprise, and unnecessary motion."
  ],
  "Playful, expressive, and energetic": [
    "Use a distinctive visual rhythm, expressive but legible type, lively feedback, and purposeful moments of surprise.",
    "Avoid visual noise, confusing navigation, and motion that obscures the task."
  ],
  "Immersive, cinematic, and memorable": [
    "Use a clear focal point, deliberate pacing, coherent transitions, layered depth, and a controlled sense of reveal.",
    "Avoid spectacle without meaning, slow blocking interactions, and inaccessible contrast."
  ],
  "Precise, quiet, and trustworthy": [
    "Use restrained visual language, exact labels, stable layouts, transparent states, and predictable interactions.",
    "Avoid decorative ambiguity, exaggerated claims, hidden choices, and unsupported reassurance."
  ]
};

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const type = document.querySelector("#artifact-type").value;
  const audience = document.querySelector("#audience").value;
  const direction = document.querySelector("#direction").value;
  const goal = document.querySelector("#goal").value.trim() || "Complete the primary task clearly";
  const guidance = directions[direction] || directions["Calm, clear, and reassuring"];

  const brief = [
    "HUMAN EXPERIENCE & TASTE — EXPERIENCE BRIEF",
    "",
    "ARTIFACT: " + type,
    "AUDIENCE: " + audience,
    "GOAL: " + goal,
    "EXPERIENCE DIRECTION: " + direction,
    "",
    "DESIGN GUIDANCE",
    "- " + guidance[0],
    "- " + guidance[1],
    "",
    "CONTINUOUS REVIEW",
    "1. Understand the person's situation and the stakes.",
    "2. Create with the experience direction in view.",
    "3. Inspect the actual artifact from the audience's perspective.",
    "4. Fix the highest-impact friction and re-check it.",
    "",
    "CHECK BEFORE HANDOFF",
    "- Is the primary goal clear and achievable?",
    "- Does the artifact respect accessibility, trust, and user agency?",
    "- Does the level of polish fit the context rather than a generic style?",
    "- State what was actually tested and what remains unverified.",
    "",
    "Do not claim to literally feel emotion or fabricate audience validation."
  ].join("\n");

  briefText.textContent = brief;
  output.hidden = false;
  copyStatus.textContent = "Brief created locally. Adjust the choices to explore another direction.";
});

copyBrief?.addEventListener("click", async () => {
  const value = briefText?.textContent || "";
  try {
    await navigator.clipboard.writeText(value);
    copyStatus.textContent = "Copied to clipboard.";
  } catch {
    copyStatus.textContent = "Clipboard access is unavailable. Select the brief text and copy it manually.";
  }
});

const modelViewer = document.querySelector("model-viewer");
if (modelViewer && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  modelViewer.removeAttribute("auto-rotate");
}

const copyInstall = document.querySelector("#copy-install");
copyInstall?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("npx skills add biniyam69/human-experience-taste");
    copyInstall.textContent = "COPIED";
    window.setTimeout(() => { copyInstall.textContent = "COPY"; }, 1800);
  } catch {
    copyInstall.textContent = "SELECT";
  }
});
