// Generic form handlers for contact + book-visit pages
document.addEventListener("DOMContentLoaded",()=>{
  // Contact form
  const cf=document.getElementById("contact-form");
  if(cf){
    cf.addEventListener("submit",e=>{
      e.preventDefault();
      cf.style.display="none";
      document.getElementById("contact-success").style.display="block";
    });
  }

  // Book visit form
  const bf=document.getElementById("book-form");
  if(bf){
    const sel=document.getElementById("bv-property");
    if(sel){
      PROPERTIES.forEach(p=>sel.insertAdjacentHTML("beforeend",`<option value="${p.id}">${p.title} — ${p.city}</option>`));
      const pre=new URLSearchParams(location.search).get("id");
      if(pre) sel.value=pre;
    }
    bf.addEventListener("submit",e=>{
      e.preventDefault();
      const data=Object.fromEntries(new FormData(bf).entries());
      const prop=getProperty(data.property);
      bf.style.display="none";
      const ok=document.getElementById("book-success");
      ok.style.display="block";
      ok.innerHTML=`✅ Visit booked! We'll see you on <b>${data.date}</b> at <b>${data.time}</b> for <b>${prop?prop.title:"the selected property"}</b>. A confirmation has been sent to <b>${data.email}</b>.`;
    });
  }
});
