const products = [
 {name:"Everyday Overshirt",category:"Men",detail:"Relaxed fit · Sample listing",price:"₹—",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=80"},
 {name:"Minimal Co-ord Set",category:"Women",detail:"Easy styling · Sample listing",price:"₹—",image:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=700&q=80"},
 {name:"Classic Casual Shirt",category:"Men",detail:"Everyday essential · Sample listing",price:"₹—",image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80"},
 {name:"Soft Day Dress",category:"Women",detail:"Versatile style · Sample listing",price:"₹—",image:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=700&q=80"}
];
const grid=document.getElementById("productGrid");
function render(filter="All"){
 grid.innerHTML="";
 products.filter(p=>filter==="All"||p.category===filter).forEach(p=>{
  const card=document.createElement("article");
  card.className="product-card";
  card.innerHTML=`<div class="product-image" style="background-image:url('${p.image}')"><span class="product-tag">${p.category} · Sample</span></div><div class="product-info"><h3>${p.name}</h3><p>${p.detail}</p><div class="product-bottom"><span>${p.price}</span><button class="enquire" type="button" disabled>Enquiries soon</button></div></div>`;
  grid.appendChild(card);
 });
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
 btn.classList.add("active");
 render(btn.dataset.filter);
}));
document.querySelectorAll("[data-filter-link]").forEach(link=>link.addEventListener("click",()=>{
 const f=link.dataset.filterLink;
 document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===f));
 render(f);
}));
document.getElementById("year").textContent=new Date().getFullYear();
render();
