// IMPORTANTE: troque pelo número da pizzaria com DDI e DDD, somente dígitos.
const WHATSAPP_NUMBER = "5582996355177";

const pizzas = [
  {name:"Calabresa",category:"Mais pedidas",description:"Calabresa fatiada, cebola, muçarela e um toque de orégano.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85",prices:{M:34.90,G:44.90,F:54.90}},
  {name:"Margherita",category:"Tradicionais",description:"Muçarela, tomate fresco, manjericão e azeite.",image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",prices:{M:34.90,G:44.90,F:54.90}},
  {name:"Portuguesa",category:"Tradicionais",description:"Presunto, ovo, cebola, ervilha, muçarela e azeitonas.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",prices:{M:36.90,G:46.90,F:56.90}},
  {name:"Frango com Catupiry",category:"Mais pedidas",description:"Frango desfiado temperado, catupiry cremoso e muçarela.",image:"https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=80",prices:{M:37.90,G:47.90,F:57.90}},
  {name:"Quatro Queijos",category:"Especiais",description:"Muçarela, parmesão, provolone e gorgonzola.",image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",prices:{M:39.90,G:49.90,F:59.90}},
  {name:"Carne de Sol com Nata",category:"Especiais",description:"Carne de sol desfiada, nata cremosa, cebola roxa e muçarela.",image:"https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=900&q=80",prices:{M:42.90,G:52.90,F:62.90}},
  {name:"Chocolate com Morango",category:"Doces",description:"Chocolate cremoso, morangos frescos e raspas de chocolate.",image:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=80",prices:{M:35.90,G:45.90,F:55.90}},
  {name:"Refrigerante 2L",category:"Bebidas",description:"Consulte os sabores disponíveis no atendimento.",image:"https://images.unsplash.com/photo-1629203851122-3726ecdf080e?auto=format&fit=crop&w=900&q=80",prices:{M:10.00,G:10.00,F:10.00}}
];

const grid=document.getElementById("menu-grid");
const money=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function renderMenu(category="Todas"){
  const shown=pizzas.filter(p=>category==="Todas"||p.category===category);
  grid.innerHTML=shown.map(p=>`
    <article class="pizza-card">
      <div class="pizza-photo" style="background-image:url('${p.image}')"></div>
      <div class="pizza-info"><h3>${p.name}</h3><p>${p.description}</p>
        <div class="price-list"><span>M<b>${money(p.prices.M)}</b></span><span>G<b>${money(p.prices.G)}</b></span><span>Família<b>${money(p.prices.F)}</b></span></div>
        <a class="btn btn-primary order-pizza" href="#" data-flavor="${p.name}">Pedir esta pizza ↗</a>
      </div>
    </article>`).join("");
}
renderMenu();
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");renderMenu(btn.dataset.category);
}));
function openWhatsApp(message){
  const number=WHATSAPP_NUMBER.replace(/\D/g,"");
  if(number.length<12){alert("Configure o número do WhatsApp da pizzaria no arquivo script.js.");return;}
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,"_blank","noopener");
}
document.addEventListener("click",e=>{
  const order=e.target.closest("[data-whatsapp],.order-pizza");
  if(!order)return;e.preventDefault();
  if(order.dataset.flavor)openWhatsApp(`Olá! Quero pedir a pizza ${order.dataset.flavor}. Quais tamanhos e preços estão disponíveis?`);
  else openWhatsApp(order.dataset.whatsapp);
});
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{const isOpen=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",isOpen);});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();

// Efeito tilt 3D sutil na imagem principal (desativado em dispositivos sem hover)
const heroTilt=document.querySelector(".hero-image-wrap");
const heroVisual=heroTilt?.querySelector(".hero-image");
if(heroTilt&&heroVisual&&window.matchMedia("(hover:hover)").matches){
  heroTilt.addEventListener("mousemove",e=>{
    const rect=heroTilt.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width-.5;
    const y=(e.clientY-rect.top)/rect.height-.5;
    heroVisual.style.transform=`rotateY(${x*12}deg) rotateX(${-y*12}deg) scale(1.035)`;
    heroVisual.style.boxShadow=`${-x*18}px ${y*18+20}px 60px #0008`;
  });
  heroTilt.addEventListener("mouseleave",()=>{
    heroVisual.style.transform="rotateY(0deg) rotateX(0deg) scale(1)";
    heroVisual.style.boxShadow="0 20px 60px #0006";
  });
}
