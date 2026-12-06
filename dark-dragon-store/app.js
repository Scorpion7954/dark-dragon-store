// CONFIGURACIÓN: reemplazá el número por tu WhatsApp con código de país y área, sin + ni espacios.
const WHATSAPP_NUMBER = "5490000000000";
const money = n => new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0}).format(n);
const defaultProducts = [
 {id:1,name:"Auriculares inalámbricos",category:"Accesorios",price:18500,icon:"🎧"},
 {id:2,name:"Mouse gamer RGB",category:"Computación",price:22000,icon:"🖱️"},
 {id:3,name:"Control inalámbrico",category:"Consolas",price:35000,icon:"🎮"},
 {id:4,name:"Cargador USB-C",category:"Accesorios",price:12000,icon:"🔌"},
 {id:5,name:"Memoria SSD 480 GB",category:"Computación",price:58000,icon:"💾"},
 {id:6,name:"Soporte para celular",category:"Celulares",price:9500,icon:"📱"},
 {id:7,name:"Teclado mecánico",category:"Computación",price:42000,icon:"⌨️"},
 {id:8,name:"Joystick gamer",category:"Consolas",price:27000,icon:"🕹️"}
];
const read = (key,fallback) => {try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}};
let products = read("dd_products",defaultProducts), cart = read("dd_cart",[]);
const grid=document.getElementById("productGrid");
function renderProducts(category="Todos"){grid.innerHTML="";products.filter(p=>category==="Todos"||p.category===category).forEach(p=>{const card=document.createElement("article");card.className="product-card";card.innerHTML=`<div class="product-visual">${p.icon||"📦"}</div><div class="product-info"><span class="category">${p.category}</span><h3>${escapeHtml(p.name)}</h3><div class="price">${money(Number(p.price))}</div><button class="add" data-add="${p.id}">AGREGAR AL CARRITO</button></div>`;grid.append(card)});if(!grid.children.length)grid.innerHTML='<p class="muted">Todavía no hay productos en esta categoría.</p>'}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function saveCart(){localStorage.setItem("dd_cart",JSON.stringify(cart));renderCartCount()}
function renderCartCount(){document.getElementById("cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0)}
function renderCart(){const box=document.getElementById("cartItems");box.innerHTML="";let total=0;cart.forEach(item=>{const p=products.find(x=>x.id===item.id);if(!p)return;total+=p.price*item.qty;const row=document.createElement("div");row.className="cart-line";row.innerHTML=`<span>${escapeHtml(p.name)} × ${item.qty}</span><span>${money(p.price*item.qty)} <button data-remove="${p.id}">Quitar</button></span>`;box.append(row)});if(!cart.length)box.innerHTML='<p class="muted">Tu carrito está vacío.</p>';document.getElementById("cartTotal").textContent=money(total)}
document.addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add){const id=Number(add.dataset.add),item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});saveCart();add.textContent="AGREGADO ✓";setTimeout(()=>add.textContent="AGREGAR AL CARRITO",900)}const rem=e.target.closest("[data-remove]");if(rem){cart=cart.filter(x=>x.id!==Number(rem.dataset.remove));saveCart();renderCart()}});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts(b.dataset.category)});
const modal=document.getElementById("cartModal");document.getElementById("openCart").onclick=()=>{renderCart();modal.hidden=false};document.getElementById("closeCart").onclick=()=>modal.hidden=true;modal.addEventListener("click",e=>{if(e.target===modal)modal.hidden=true});
function wa(text){return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`}
document.getElementById("checkout").onclick=()=>{if(!cart.length){alert("Agregá algún producto al carrito.");return}let lines=cart.map(i=>{const p=products.find(x=>x.id===i.id);return p?`- ${p.name} x${i.qty}: ${money(p.price*i.qty)}`:""}).filter(Boolean);let total=cart.reduce((s,i)=>{const p=products.find(x=>x.id===i.id);return s+(p?p.price*i.qty:0)},0);window.open(wa("Hola Dark Dragon Store, quiero consultar por este pedido:\n"+lines.join("\n")+"\nTotal estimado: "+money(total)),"_blank")};
["serviceWhatsapp","contactWhatsapp"].forEach(id=>document.getElementById(id).href=wa("Hola Dark Dragon Store, quisiera hacer una consulta."));
document.getElementById("trackingForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("trackingResult").textContent="Este seguimiento todavía no está conectado. Escribinos por WhatsApp con tu código y te informamos el estado.";});
document.getElementById("menuToggle").onclick=()=>document.getElementById("nav").classList.toggle("open");
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCartCount();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
