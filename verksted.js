const machines = [
  {
    id: "motorsag",
    alt: "Oransje motorsag med sverdet vendt mot venstre.",
    photos: [
      "Motorsaga på betonggulvet, sett bakfra.",
      "Sverdet og kjedet sett fra fronten.",
      "Nærbilde av motordekselet og det bakre håndtaket.",
      "Motorsaga med startsnora og sverdet sett fra siden."
    ],
    parts: [
      { x: 35, y: 62, name: "Sverd og kjede", text: "Sverdet holder kjedet på plass. De små tennene på kjedet skjærer gjennom veden." },
      { x: 59, y: 24, name: "Håndvern", text: "Håndvernet sitter foran det fremre håndtaket og beskytter hånda." },
      { x: 87, y: 36, name: "Snorstart", text: "Startsnora dreier motoren rundt. En fjær trekker snora inn igjen." }
    ]
  },
  {
    id: "klipper",
    alt: "Oransje og svart gressklipper sett skrått ovenfra.",
    photos: [
      "Gressklipperen sett skrått ovenfra i garasjen.",
      "Motordekselet og startsnora på gressklipperen.",
      "Motoren sett forfra med tennpluggledningen i midten.",
      "Gressklipperen sett rett ovenfra i lyset fra en lykt."
    ],
    parts: [
      { x: 36, y: 56, name: "Forhjul", text: "Slark i et hjul kan gjøre at klipperen går skjevt og klipper ujevnt." },
      { x: 68, y: 24, name: "Luftinntak", text: "Gjennom åpningene i dekselet trekkes det inn luft som kjøler motoren." },
      { x: 61, y: 73, name: "Klippehus", text: "Den buede kappen omslutter kniven og styrer hvor det avklipte gresset havner." }
    ]
  },
  {
    id: "freser",
    alt: "Rød snøfreser med svart utkaster og grovmønstrede hjul.",
    photos: [
      "Snøfreseren med rød front og svart utkaster.",
      "Motoren, hjulet og håndtakene på snøfreseren.",
      "Utkasteren og arbeidslyset sett fra siden."
    ],
    parts: [
      { x: 49, y: 33, name: "Bensintank", text: "Fra tanken går bensinen gjennom en slange til forgasseren, der den blandes med luft." },
      { x: 70, y: 23, name: "Utkaster", text: "Retningen på tuten avgjør hvor snøen lander." },
      { x: 81, y: 74, name: "Innmater", text: "De spiralformede skovlene samler snøen mot midten av freseren." }
    ]
  },
  {
    id: "trimmer",
    alt: "Hvit og oransje gresstrimmer med svart bøylehåndtak.",
    photos: [
      "Gresstrimmeren ved en rød trevegg i vinterlys.",
      "Skaftet og trimmerhodet med beskyttelsesskjerm."
    ],
    parts: [
      { x: 33, y: 65, name: "Bøylehåndtak", text: "Det fremre håndtaket gir støtte og gjør det enklere å styre trimmeren." },
      { x: 55, y: 59, name: "Gasshendel", text: "Gasshendelen regulerer hvor fort motoren går." },
      { x: 81, y: 29, name: "Motor", text: "Kraften fra motoren går gjennom en aksel i skaftet til trimmerhodet." }
    ]
  }
];

const menu = document.querySelector("nav");
const menuToggle = document.querySelector(".menu-toggle");
const showcase = document.querySelector(".showcase");
const stage = showcase.querySelector(".stage");
const machineImage = document.querySelector("#maskin");
const points = stage.querySelector(".points");
const annotation = stage.querySelector(".annotation");
const cards = document.querySelector(".machines");
const gallery = document.querySelector(".gallery");
const photo = gallery.querySelector(".photo");
const thumbnails = gallery.querySelector(".thumbs");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let machineIndex = 0;
let activePoint;
let galleryMachine;
let photoIndex;

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
}

menuToggle.addEventListener("click", event => {
  const open = !menu.classList.contains("open");
  setMenu(open);
  if (open && event.detail === 0) menu.querySelector("a").focus();
});
document.querySelector(".masthead").addEventListener("focusout", event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener("click", event => {
  if (!menuToggle.contains(event.target)) setMenu(false);
  if (!annotation.contains(event.target) && !points.contains(event.target)) closePart();
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (menu.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
  if (activePoint) closePart(true);
});

function closePart(restoreFocus = false) {
  if (!activePoint) return;
  activePoint.setAttribute("aria-expanded", "false");
  activePoint.removeAttribute("aria-describedby");
  if (restoreFocus) activePoint.focus({ preventScroll: true });
  annotation.hidden = true;
  activePoint = null;
}

function positionPart() {
  if (!activePoint) return;
  const mobile = window.matchMedia("(max-width: 760px)").matches;
  const start = mobile ? 10 : stage.clientWidth * .24;
  const end = stage.clientWidth - annotation.offsetWidth - 12;
  const left = activePoint.offsetLeft - annotation.offsetWidth / 2;
  const gap = mobile ? 25 : 30;
  const above = activePoint.offsetTop - annotation.offsetHeight - gap;
  const below = activePoint.offsetTop + gap;
  const fitsBelow = below + annotation.offsetHeight <= stage.clientHeight;
  annotation.style.left = Math.min(end, Math.max(start, left)) + "px";
  annotation.style.top = (above >= 0 || (!fitsBelow && activePoint.offsetTop > stage.clientHeight / 2) ? above : below) + "px";
}

function togglePart(button, part) {
  const isOpen = activePoint === button;
  closePart();
  if (isOpen) return;
  activePoint = button;
  annotation.querySelector("strong").textContent = part.name;
  annotation.querySelector("p").textContent = part.text;
  annotation.hidden = false;
  button.setAttribute("aria-expanded", "true");
  button.setAttribute("aria-describedby", "forklaring");
  positionPart();
  annotation.scrollIntoView({ block: "nearest", inline: "nearest" });
}

annotation.querySelector("button").addEventListener("click", () => closePart(true));
window.addEventListener("resize", positionPart);

function reveal(image) {
  if (!reducedMotion.matches) {
    image.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
  }
}

function showMachine(index) {
  closePart();
  machineIndex = (index + machines.length) % machines.length;
  const machine = machines[machineIndex];
  const path = "assets/maskiner/" + machine.id;
  const card = cards.querySelector('[data-machine="' + machine.id + '"]');
  machineImage.srcset = path + "-900.webp 900w, " + path + "-1536.webp 1536w";
  machineImage.src = path + "-1536.webp";
  machineImage.alt = machine.alt + " Bearbeidet elevfoto.";
  showcase.querySelector(".counter").textContent = String(machineIndex + 1).padStart(2, "0");
  showcase.querySelector(".readout strong").textContent = card.querySelector("h3").textContent;
  points.replaceChildren();
  for (const part of machine.parts) {
    const point = document.createElement("button");
    point.className = "point";
    point.setAttribute("aria-label", "Om " + part.name.toLowerCase());
    point.setAttribute("aria-expanded", "false");
    point.setAttribute("aria-controls", "forklaring");
    point.style.left = part.x + "%";
    point.style.top = part.y + "%";
    point.addEventListener("click", () => togglePart(point, part));
    points.append(point);
  }
}

function listenForSlides(root, surface, change) {
  root.querySelector(".prev").addEventListener("click", () => change(-1));
  root.querySelector(".next").addEventListener("click", () => change(1));
  root.addEventListener("keydown", event => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    if (surface.contains(document.activeElement) && root === showcase) {
      root.querySelector(direction > 0 ? ".next" : ".prev").focus({ preventScroll: true });
    }
    change(direction);
  });

  let start;
  surface.addEventListener("touchstart", event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  surface.addEventListener("touchend", event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) change(dx < 0 ? 1 : -1);
    start = null;
  }, { passive: true });
}

listenForSlides(showcase, stage, direction => showMachine(machineIndex + direction));
showMachine(0);
machineImage.addEventListener("load", () => reveal(machineImage));
const viewButtons = document.querySelectorAll("[data-view]");
for (const button of viewButtons) {
  button.addEventListener("click", () => {
    cards.classList.toggle("list", button.dataset.view === "liste");
    for (const view of viewButtons) view.setAttribute("aria-pressed", view === button);
  });
}

function showPhoto(index) {
  const count = galleryMachine.photos.length;
  photoIndex = (index + count) % count;
  const thumb = thumbnails.children[photoIndex];
  photo.src = thumb.querySelector("img").src;
  photo.alt = galleryMachine.photos[photoIndex];
  gallery.querySelector(".photo-count").textContent = (photoIndex + 1) + " / " + count;
  for (const button of thumbnails.children) button.setAttribute("aria-pressed", button === thumb);
}

function openGallery(card) {
  galleryMachine = machines.find(machine => machine.id === card.dataset.machine);
  gallery.querySelector("h2").textContent = card.querySelector("h3").textContent;
  gallery.querySelector(".example").textContent = card.querySelector("p").textContent;
  thumbnails.replaceChildren();
  galleryMachine.photos.forEach((description, index) => {
    const button = document.createElement("button");
    button.setAttribute("aria-label", "Vis bilde " + (index + 1) + ". " + description);
    const image = new Image();
    image.src = "assets/maskiner/" + galleryMachine.id + "-foto-" + (index + 1) + ".webp";
    image.alt = "";
    button.append(image);
    button.addEventListener("click", () => showPhoto(index));
    thumbnails.append(button);
  });
  showPhoto(0);
  gallery.showModal();
  gallery.scrollTop = 0;
}

for (const card of cards.children) {
  const link = card.querySelector("a");
  link.setAttribute("aria-haspopup", "dialog");
  link.setAttribute("aria-label", card.querySelector("h3").textContent + " – se bilder og eksempel");
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openGallery(card);
  });
}
listenForSlides(gallery, gallery.querySelector(".gallery-photo"), direction => showPhoto(photoIndex + direction));
photo.addEventListener("load", () => reveal(photo));
gallery.querySelector(".dismiss").addEventListener("click", () => gallery.close());
gallery.querySelector(".price-link").addEventListener("click", () => gallery.close());
gallery.addEventListener("click", event => {
  if (event.target !== gallery) return;
  const rect = gallery.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
    gallery.close();
  }
});

document.documentElement.classList.add("enhanced");
menuToggle.hidden = false;
document.querySelector(".views").hidden = false;
showcase.querySelector(".carousel-controls").hidden = false;
