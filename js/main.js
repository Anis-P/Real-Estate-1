// Shared site behavior: header, mobile menu, year, reveal animations
document.addEventListener("DOMContentLoaded",()=>{
  // year
  const y=document.querySelector("[data-year]");
  if(y) y.textContent=new Date().getFullYear();

  // mobile menu
  const btn=document.querySelector(".menu-btn");
  const menu=document.querySelector(".mobile-menu");
  if(btn&&menu){
    btn.addEventListener("click",()=>menu.classList.toggle("open"));
    menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.classList.remove("open")));
  }

  // mark active link based on filename
  const here=(location.pathname.split("/").pop()||"index.html").toLowerCase();
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(a=>{
    const href=(a.getAttribute("href")||"").toLowerCase();
    if(href===here || (here==="" && href==="index.html")) a.classList.add("active");
  });

  // reveal on scroll
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("show"); io.unobserve(e.target);} });
  },{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
});

// Reusable card renderer
function propertyCard(p){
  return `
  <article class="card reveal">
    <a href="property.html?id=${p.id}" class="thumb">
      <img src="${p.cover}" alt="${p.title}" loading="lazy">
      <span class="tag">${p.type}</span>
      <span class="fav" aria-hidden="true">♡</span>
    </a>
    <div class="card-body">
      <div class="meta"><span>📍 ${p.location}, ${p.city}</span><span>★ ${p.rating}</span></div>
      <h3><a href="property.html?id=${p.id}">${p.title}</a></h3>
      <div class="feat">
        ${p.bhk?`<span>🛏 ${p.bhk} BHK</span>`:""}
        <span>🛁 ${p.bath} Bath</span>
        <span>📐 ${p.area.toLocaleString("en-IN")} sqft</span>
      </div>
      <div class="price">
        <strong>${formatINR(p.price)}</strong>
        <a href="property.html?id=${p.id}">View Details →</a>
      </div>
    </div>
  </article>`;
}
