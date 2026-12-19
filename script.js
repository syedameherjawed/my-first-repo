const products = {
  m1:{name:"Signature Oxford Shirt",price:180,detail:"Ivory · Tailored fit"},
  m2:{name:"Modern Tailored Jacket",price:420,detail:"Sand · Wool blend"},
  m3:{name:"Essential Logo Tee",price:95,detail:"Black · Organic cotton"},
  m4:{name:"Cashmere Knit",price:260,detail:"Charcoal · Soft-touch"},
  w1:{name:"Evening Silhouette Dress",price:350,detail:"Black · Fluid drape"},
  w2:{name:"City Tailored Blazer",price:390,detail:"Oat · Relaxed fit"},
  w3:{name:"Mini Evening Bag",price:295,detail:"Tan · Structured"},
  w4:{name:"Silk Essential Top",price:210,detail:"Cream · Pure silk"},
  g1:{name:"Classic Noir Frames",price:220,detail:"Black · UV protection"},
  g2:{name:"Golden Hour Aviators",price:245,detail:"Gold · Gradient lens"},
  g3:{name:"Modern Statement",price:230,detail:"Tortoise · UV protection"}
};
let cart = [];
const $ = (id) => document.getElementById(id);
const cartDrawer = $("cartDrawer"), backdrop = $("drawerBackdrop");
function money(n){return "$"+n.toLocaleString("en-US")}
function showToast(message){const t=$("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1900)}
function addToCart(id){const p=products[id];if(!p)return;const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,...p,qty:1});renderCart();showToast("Added to your bag")}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);renderCart()}
function renderCart(){
  const count=cart.reduce((n,x)=>n+x.qty,0),total=cart.reduce((n,x)=>n+x.price*x.qty,0);
  $("cartCount").textContent=count;$("drawerCount").textContent=`(${count})`;$("cartTotal").textContent=money(total);
  $("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><div><h4>${x.name}</h4><p>${x.detail} · Qty ${x.qty}</p><button class="remove-item" data-remove="${x.id}">REMOVE</button></div><strong>${money(x.price*x.qty)}</strong></div>`).join(""):'<p class="empty-cart">Your bag is waiting for something beautiful.</p>';
}
document.querySelectorAll(".quick-add").forEach(b=>b.addEventListener("click",()=>addToCart(b.dataset.id)));
$("cartToggle").addEventListener("click",()=>{cartDrawer.classList.add("open");backdrop.classList.add("open")});
function closeCart(){cartDrawer.classList.remove("open");backdrop.classList.remove("open")}
$("closeCart").addEventListener("click",closeCart);backdrop.addEventListener("click",closeCart);
$("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b)removeFromCart(b.dataset.remove)});
$("checkoutButton").addEventListener("click",()=>showToast(cart.length?"Demo checkout: connect a payment gateway to accept orders.":"Your bag is empty"));
$("menuToggle").addEventListener("click",()=>$("nav").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",()=> $("nav").classList.remove("open")));
$("searchToggle").addEventListener("click",()=>$("searchPanel").classList.add("open"));
$("closeSearch").addEventListener("click",()=>$("searchPanel").classList.remove("open"));
$("siteSearch").addEventListener("keydown",e=>{if(e.key==="Enter"){const q=e.target.value.toLowerCase();const target=q.includes("glass")||q.includes("eye")?"glasses":q.includes("dress")||q.includes("women")?"women":"men";location.hash=target;$("searchPanel").classList.remove("open")}});
$("contactForm").addEventListener("submit",e=>{e.preventDefault();$("formMessage").textContent="Thank you! Your demo message has been received.";e.target.reset()});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".product-card,.collection-card,.editorial-text,.section-heading,.contact-intro,.contact-form").forEach(el=>{el.style.opacity="0";el.style.transform="translateY(22px)";el.style.transition="opacity .7s ease, transform .7s ease";observer.observe(el)});
const style=document.createElement("style");style.textContent=".in-view{opacity:1!important;transform:translateY(0)!important}";document.head.appendChild(style);
