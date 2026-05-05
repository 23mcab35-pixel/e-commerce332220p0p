let data = [
{ id:1, name:"iPhone", price:80000, category:"mobile", img:"https://picsum.photos/200?1"},
{ id:2, name:"Laptop", price:50000, category:"laptop", img:"https://picsum.photos/200?2"},
{ id:3, name:"Shoes", price:3000, category:"fashion", img:"https://picsum.photos/200?3"}
];

// PRODUCTS PAGE
if(document.getElementById("products")){
let category = new URLSearchParams(window.location.search).get("category");
let filtered = data.filter(p => p.category === category);

document.getElementById("products").innerHTML =
filtered.map(p => `
<div class="card">
<img src="${p.img}">
<h4>${p.name}</h4>
<p>₹${p.price}</p>
<a href="product.html?id=${p.id}"><button class="btn">View</button></a>
</div>
`).join("");
}

// PRODUCT PAGE
if(document.getElementById("product")){
let id = new URLSearchParams(window.location.search).get("id");
let p = data.find(x=>x.id==id);

document.getElementById("product").innerHTML = `
<img src="${p.img}" width="300"><br>
<h2>${p.name}</h2>
<p>₹${p.price}</p>
<button onclick="addCart('${p.name}')">Add to Cart</button>
`;
}

// CART
function addCart(name){
let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart.push(name);
localStorage.setItem("cart", JSON.stringify(cart));
alert("Added to cart");
}

if(document.getElementById("cart")){
let cart = JSON.parse(localStorage.getItem("cart")) || [];
document.getElementById("cart").innerHTML =
cart.map(i => `<li>${i}</li>`).join("");
}

// PAYMENT
function pay(){
alert("Payment Successful");
localStorage.clear();
}