// Property detail page
document.addEventListener("DOMContentLoaded",()=>{
  const root=document.getElementById("detail-root");
  if(!root) return;
  const id=new URLSearchParams(location.search).get("id");
  const p=getProperty(id) || PROPERTIES[0];
  document.title = p.title + " — EliteState";

  const gallery = `
    <div class="gallery">
      <div class="main-img"><img id="main-img" src="${p.gallery[0]}" alt="${p.title}"></div>
      <div class="thumbs">
        ${p.gallery.map((g,i)=>`<button data-src="${g}" class="${i===0?'active':''}"><img src="${g}" alt=""></button>`).join("")}
      </div>
    </div>`;

  const amenities = p.amenities.map(a=>`<span>${a}</span>`).join("");

  root.innerHTML = `
    <div class="detail-grid">
      <div class="detail">
        ${gallery}
        <span class="eyebrow">${p.type} · ${p.city}</span>
        <h1>${p.title}</h1>
        <div class="loc">📍 ${p.location}, ${p.city}  ·  ★ ${p.rating} rating</div>
        <p>${p.desc} Carefully curated finishes, premium imported fittings, and double-glazed acoustic windows ensure comfort year-round. Floor-to-ceiling light, generous storage, and seamless indoor-outdoor flow define every room.</p>

        <div class="kpi-row">
          ${p.bhk?`<div class="kpi"><strong>${p.bhk}</strong><span>Bedrooms</span></div>`:""}
          <div class="kpi"><strong>${p.bath}</strong><span>Bathrooms</span></div>
          <div class="kpi"><strong>${p.area.toLocaleString("en-IN")}</strong><span>Sq Ft</span></div>
          <div class="kpi"><strong>${p.rating}</strong><span>Rating</span></div>
        </div>

        <h2 style="margin-top:2rem">Amenities</h2>
        <div class="amenities">${amenities}</div>

        <h2 style="margin-top:2rem">Location</h2>
        <p class="muted">Minutes from premium schools, dining and business hubs in ${p.city}.</p>
        <div class="map">
          <iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=${encodeURIComponent(p.location+', '+p.city)}&output=embed"></iframe>
        </div>

        <h2 style="margin-top:3rem">Reviews</h2>
        <div class="tgrid" style="margin-top:1.4rem">
          <div class="tcard"><div class="stars">★★★★★</div><p>"Walkthrough was excellent. The space felt even better than the photos."</p><div class="who"><div class="avatar">A</div><div><strong>Aarav S.</strong><span>Verified visitor</span></div></div></div>
          <div class="tcard"><div class="stars">★★★★★</div><p>"Smooth process from booking the visit to closing. Highly recommended."</p><div class="who"><div class="avatar">M</div><div><strong>Meera K.</strong><span>Buyer</span></div></div></div>
          <div class="tcard"><div class="stars">★★★★☆</div><p>"Beautiful interiors, premium build quality and a great neighbourhood."</p><div class="who"><div class="avatar">R</div><div><strong>Rohan P.</strong><span>Buyer</span></div></div></div>
        </div>
      </div>

      <aside>
        <div class="sidebar-card">
          <div class="price">${formatINR(p.price)}</div>
          <div class="per">All-inclusive · Negotiable</div>
          <form id="enquiry-form">
            <div class="form-row"><label>Your name</label><input required name="name" placeholder="Full name"></div>
            <div class="form-row"><label>Email</label><input required type="email" name="email" placeholder="you@example.com"></div>
            <div class="form-row"><label>Phone</label><input required name="phone" placeholder="+91 ..."></div>
            <div class="form-row"><label>Message</label><textarea name="msg" placeholder="I would like more details about ${p.title}"></textarea></div>
            <button class="btn btn-primary" type="submit" style="width:100%;justify-content:center">Send Enquiry</button>
            <a href="book-visit.html?id=${p.id}" class="btn btn-gold" style="width:100%;justify-content:center;margin-top:.6rem">Book a Visit</a>
          </form>
          <div id="enq-success" class="success" style="display:none;margin-top:1rem">Thanks! Our agent will reach out within 1 hour.</div>
        </div>
      </aside>
    </div>

    <section style="padding:5rem 0 0">
      <div class="section-head"><div><span class="eyebrow">More to Explore</span><h2>Related Properties</h2></div></div>
      <div class="grid grid-3" id="related"></div>
    </section>
  `;

  // gallery interactions
  const main=document.getElementById("main-img");
  document.querySelectorAll(".thumbs button").forEach(b=>{
    b.addEventListener("click",()=>{
      document.querySelectorAll(".thumbs button").forEach(x=>x.classList.remove("active"));
      b.classList.add("active");
      main.src=b.dataset.src;
    });
  });

  // enquiry form
  const form=document.getElementById("enquiry-form");
  form.addEventListener("submit",e=>{
    e.preventDefault();
    form.style.display="none";
    document.getElementById("enq-success").style.display="block";
  });

  // related
  const related=PROPERTIES.filter(x=>x.id!==p.id && (x.type===p.type||x.city===p.city)).slice(0,3);
  document.getElementById("related").innerHTML = (related.length?related:PROPERTIES.slice(0,3)).map(propertyCard).join("");
});
