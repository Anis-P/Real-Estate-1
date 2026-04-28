// Listings page: filtering & rendering
document.addEventListener("DOMContentLoaded",()=>{
  const grid=document.getElementById("listings-grid");
  if(!grid) return;
  const fSearch=document.getElementById("f-search");
  const fType=document.getElementById("f-type");
  const fCity=document.getElementById("f-city");
  const fBhk=document.getElementById("f-bhk");
  const fSort=document.getElementById("f-sort");
  const reset=document.getElementById("f-reset");
  const count=document.getElementById("results-count");

  // populate cities
  const cities=[...new Set(PROPERTIES.map(p=>p.city))].sort();
  cities.forEach(c=>fCity.insertAdjacentHTML("beforeend",`<option value="${c}">${c}</option>`));

  // pre-select from URL ?type=Villa
  const params=new URLSearchParams(location.search);
  if(params.get("type")) fType.value=params.get("type");
  if(params.get("city")) fCity.value=params.get("city");
  if(params.get("q")) fSearch.value=params.get("q");

  function render(){
    const q=(fSearch.value||"").toLowerCase().trim();
    const t=fType.value, c=fCity.value, b=fBhk.value;
    let list=PROPERTIES.filter(p=>{
      if(q && !(p.title.toLowerCase().includes(q)||p.location.toLowerCase().includes(q)||p.city.toLowerCase().includes(q))) return false;
      if(t && p.type!==t) return false;
      if(c && p.city!==c) return false;
      if(b && p.bhk<parseInt(b,10)) return false;
      return true;
    });
    const s=fSort.value;
    if(s==="price-asc") list.sort((a,b)=>a.price-b.price);
    else if(s==="price-desc") list.sort((a,b)=>b.price-a.price);
    else if(s==="rating") list.sort((a,b)=>b.rating-a.rating);
    else if(s==="area") list.sort((a,b)=>b.area-a.area);

    count.textContent=list.length;
    grid.innerHTML = list.length
      ? list.map(propertyCard).join("")
      : `<div class="empty" style="grid-column:1/-1">No properties match your filters. Try clearing them.</div>`;
    // re-trigger reveal
    grid.querySelectorAll(".reveal").forEach(el=>el.classList.add("show"));
  }

  [fSearch,fType,fCity,fBhk,fSort].forEach(el=>el.addEventListener("input",render));
  reset.addEventListener("click",()=>{
    fSearch.value="";fType.value="";fCity.value="";fBhk.value="";fSort.value="";
    render();
  });
  render();
});
