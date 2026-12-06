// ===== EDIT ME: contact, hours, menu =====
const HOURS = "Daily, 12 PM to 10 PM (please confirm)";
// type: v = veg, n = non-veg, e = egg. price: number, or null = "Ask at cafe".
// img: image path relative to this page, or null for a placeholder.
const P="";
function fb(i){const d=document.createElement("div");d.className="wash";d.textContent="illustration coming soon";i.replaceWith(d)} // graceful fallback
const MENU = {
 "Pizza":{note:"Other varieties of pizza also available.",items:[
  {n:"Cheese Burst Pizza",p:200,t:"v",img:"cheeseburst-pizza.jpg"},{n:"Margarita Pizza",p:170,t:"v",img:"margherita-pizza.jpg"},
  {n:"Veg Corn Pizza",p:170,t:"v",img:"veg-corn-pizza.jpg"},{n:"BBQ Paneer Pizza",p:190,t:"v",img:"barbecue-paneer-pizza.jpg"},
  {n:"Paneer Makhani Pizza",p:null,t:"v",img:"paneer-makhani-pizza.jpg"},{n:"Chicken Tikka Pizza",p:200,t:"n",img:"chicken-tikka-pizza.jpg"}]},
 "Burgers":{items:[{n:"Veg Burger",p:90,t:"v",img:"veg-burger.jpg"},{n:"Crunchy Chicken Burger",p:140,t:"n",img:"crunchy-chicken-burger.jpg"}]},
 "Sandwiches":{note:"Other varieties of sandwiches also available.",items:[
  {n:"Veg Corn Sandwich",p:90,t:"v",img:"veg-corn-sandwich.jpg"},{n:"Paneer Tikka Sandwich",p:100,t:"v",img:"paneer-tikka-sandwich.jpg"},
  {n:"Bombay Sandwich",p:120,t:"v",img:"bombay-sandwich.jpg"},{n:"Chicken Tikka Sandwich",p:null,t:"n",img:"chicken-tikka-sandwich.jpg"}]},
 "Momos":{items:[{n:"Veg Momos",p:90,t:"v",img:"veg-momos.jpg"},{n:"Chicken Momos",p:100,t:"n",img:"chicken-momos.jpg"}]},
 "Chinese":{items:[
  {n:"Veg Noodles",p:90,t:"v",img:"menu-images/veg-noodles.png"},{n:"Veg Fried Rice",p:90,t:"v",img:"menu-images/veg-fried-rice.png"},
  {n:"Manchurian",p:90,t:"v",img:"menu-images/manchurian.png"},{n:"Manchurian Rice",p:100,t:"v",img:"manchurian-rice.jpg"},
  {n:"Cocktail Rice",p:100,t:"v",img:"menu-images/cocktail-rice.png"},{n:"Chilli Paneer",p:120,t:"v",img:"menu-images/chilli-paneer.png"},
  {n:"Chilly Chicken",p:130,t:"n",img:"menu-images/chilly-chicken.png"}]},
 "Fries & Snacks":{items:[
  {n:"French Fries",p:100,t:"v",img:"menu-images/french-fries.png"},{n:"Peri Peri Fries",p:110,t:"v",img:"menu-images/peri-peri-fries.png"},
  {n:"Chicken 65",p:130,t:"n",img:"menu-images/chicken-65.png"},{n:"Chicken Lollipop",p:160,t:"n",img:"menu-images/chicken-lollipop.png"},
  {n:"Anda Omelette",p:70,t:"e",img:"menu-images/anda-omelette.png"},{n:"Anda Pouch",p:70,t:"e",img:"menu-images/anda-pouch.png"}]},
 "Maggi":{items:[
  {n:"Maggi",p:null,t:"v",img:"menu-images/maggi.png"},{n:"Veg Maggi",p:null,t:"v",img:"veg-maggi.jpg"},
  {n:"Cheese Masala Maggi",p:90,t:"v",img:"cheese-masala-maggi.jpg"},{n:"Chicken Maggi",p:130,t:"n",img:"chicken-maggi.jpg"}]},
 "Beverages":{items:[
  {n:"Hot Coffee",p:30,img:"hot-coffee.jpg"},{n:"Cold Coffee",p:70,img:"menu-images/cold-coffee.png"},
  {n:"Lemon Tea",p:10,img:"menu-images/lemon-tea.png"},{n:"Black Tea",p:null,img:"menu-images/black-tea.png"},
  {n:"KitKat Shake",p:120,img:"menu-images/kitkat-shake.png"},{n:"Oreo Shake",p:120,img:"menu-images/oreo-shake.png"},
  {n:"Chocolate Shake",p:120,img:"menu-images/chocolate-shake.png"},{n:"Strawberry Shake",p:null,img:"menu-images/strawberry-shake.png"}]}
};
// ===== Menu =====
const tabs=document.getElementById("tabs"),grid=document.getElementById("grid"),mnote=document.getElementById("mnote");
const LBL={v:"Veg",n:"Non-veg",e:"Egg"};
function show(cat){
  [...tabs.children].forEach(b=>{const on=b.textContent===cat;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
  const c=MENU[cat];
  mnote.textContent=c.note||"";
  grid.innerHTML=c.items.map((it,i)=>`<div class="item" style="animation-delay:${i*60}ms">
    ${it.t?`<span class="dot ${it.t}" title="${LBL[it.t]}" aria-label="${LBL[it.t]}"></span>`:""}
    ${it.img?`<img src="${P+it.img}" alt="Watercolor illustration: ${it.n}" loading="lazy" onerror="fb(this)">`:`<div class="wash">illustration coming soon</div>`}
    <h3>${it.n}</h3><p class="price ${it.p==null?"ask":""}">${it.p==null?"Ask at cafe":"₹"+it.p}</p></div>`).join("");
}
Object.keys(MENU).forEach(c=>{
  const b=document.createElement("button");b.className="tab";b.textContent=c;b.setAttribute("role","tab");
  b.onclick=()=>show(c);tabs.appendChild(b);
});
show(Object.keys(MENU)[0]);
// ===== Page behaviour =====
document.getElementById("hours").textContent=HOURS;
document.getElementById("yr").textContent=new Date().getFullYear();
const nav=document.getElementById("nav"),links=document.getElementById("links"),bg=document.getElementById("burger");
addEventListener("scroll",()=>nav.classList.toggle("solid",scrollY>40));
bg.onclick=()=>{const o=links.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
links.onclick=()=>links.classList.remove("open");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
// ===== Hero parallax (skipped for reduced motion) =====
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  const L=[...document.querySelectorAll(".l")];let mx=0,t=false;
  const go=()=>{t=false;const y=Math.min(scrollY,innerHeight);L.forEach(l=>{const d=+l.dataset.d;l.style.transform=`translate(${mx*d*80}px,${y*d}px)`})};
  const q=()=>{if(!t){t=true;requestAnimationFrame(go)}};
  addEventListener("scroll",q,{passive:true});
  addEventListener("mousemove",e=>{mx=e.clientX/innerWidth-.5;q()},{passive:true});
}
