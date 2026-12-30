// Set the official public HTTPS links when ClapK launches.
// Until then the actions show honest pre-launch information and a short walkthrough.
const CLAPK = {
  appUrl: "",
  demoUrl: ""
};

const paths = {
  home:'<path d="m3 10 9-7 9 7v11H3z"/><path d="M9 21v-8h6v8"/>',
  zap:'<path d="M13 2 4 14h8l-1 8 9-12h-8z"/>',
  shield:'<path d="M12 22S3 18 3 10V5l9-3 9 3v5c0 8-9 12-9 12z"/><path d="m8 12 3 3 5-6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M7 2v6M17 2v6"/>',
  brush:'<path d="m13 12 7-7-2-2-7 7zM11 10l-3 3 3 3 3-3M8 13c-6 0-2 5-6 7 5 1 9-1 9-4"/>',
  utensils:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M17 3c-4 4-4 12 0 12h3M20 3v18"/>',
  sparkles:'<path d="M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7zM20 2v4m-2-2h4"/>',
  camera:'<rect x="2" y="6" width="20" height="15" rx="3"/><circle cx="12" cy="13" r="4"/><path d="m7 6 2-3h6l2 3"/>',
  wrench:'<path d="M14 6a6 6 0 0 0-8 8l-4 4a2.8 2.8 0 0 0 4 4l5-6a6 6 0 0 0 8-8l-4 4-3-3z"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  message:'<path d="M21 11a9 9 0 0 1-9 9 11 11 0 0 1-4-1l-5 2 2-5a9 9 0 1 1 16-5z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M3 21a9 9 0 0 1 18 0z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  layers:'<path d="m12 3 10 6-10 6L2 9zM2 13l10 6 10-6M2 17l10 6 10-6"/>',
  growth:'<path d="m3 19 7-7 4 4 7-10M15 6h6v6"/>'
};
document.querySelectorAll("[data-icon]").forEach(el => {
  const path = paths[el.dataset.icon];
  if (path) el.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24">'+path+'</svg>';
});
const sharedNav = document.querySelector(".custom-navbar");
function updateNav() { if (sharedNav) sharedNav.classList.toggle("scrolled", window.scrollY > 20); }
window.addEventListener("scroll", updateNav, {passive:true});
updateNav();
const dialog = document.getElementById("product-dialog");
const title = document.getElementById("dialog-title");
const body = document.getElementById("dialog-body");
let opener = null;
function openProductDialog(heading, content, button) {
  opener = button;
  title.textContent = heading;
  body.innerHTML = content;
  dialog.showModal();
}
function externalLink(url) {
  try {
    const checked = new URL(url);
    if (checked.protocol === "https:") { window.open(checked.href, "_blank", "noopener,noreferrer"); return true; }
  } catch (e) {}
  return false;
}
document.getElementById("try-clapk").addEventListener("click", function () {
  if (externalLink(CLAPK.appUrl)) return;
  openProductDialog("ClapK is coming soon", "<p>We're preparing ClapK for launch. The official download link will be available here once the application is released.</p><p>For product enquiries, contact <a href='mailto:deshvegatechnologies@gmail.com'>Deshvega Technologies</a>.</p>", this);
});
document.getElementById("watch-demo").addEventListener("click", function () {
  if (externalLink(CLAPK.demoUrl)) return;
  openProductDialog("How ClapK is designed to work", "<p>Product walkthrough — a preview of the intended experience. An official demo video will be added when available.</p><ol class='demo-steps'><li><b>1</b> Discover local services and professionals.</li><li><b>2</b> Review service details and choose a suitable option.</li><li><b>3</b> Request a booking and manage it in one place.</li></ol>", this);
});
dialog.querySelectorAll(".close,.dialog-close").forEach(btn=>btn.addEventListener("click",()=>dialog.close()));
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener("close",()=>{if(opener)opener.focus()});
