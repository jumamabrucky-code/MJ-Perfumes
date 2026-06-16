let cart =
JSON.parse(localStorage.getItem("cart")) || [];

function toggleCart(){

document
.getElementById("cartDrawer")
.classList
.toggle("open");

}

function addToCart(name,price){

let item =
cart.find(x=>x.name===name);

if(item){

item.quantity++;

}
else{

cart.push({

name:name,
price:price,
quantity:1

});

}

saveCart();
updateCart();

}

function increaseQty(index){

cart[index].quantity++;

saveCart();
updateCart();

}

function decreaseQty(index){

if(cart[index].quantity>1){

cart[index].quantity--;

}
else{

cart.splice(index,1);

}

saveCart();
updateCart();

}

function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

}

function updateCart(){

let cartItems =
document.getElementById("cart-items");

let totalElement =
document.getElementById("total");

let countElement =
document.getElementById("cart-count");

cartItems.innerHTML="";

let total=0;
let count=0;

cart.forEach((item,index)=>{

total +=
item.price * item.quantity;

count += item.quantity;

cartItems.innerHTML +=

`
<li>

<strong>${item.name}</strong>

<br>

TZS ${item.price.toLocaleString()}

<br>

<button
class="qty-btn"
onclick="decreaseQty(${index})">
-
</button>

${item.quantity}

<button
class="qty-btn"
onclick="increaseQty(${index})">
+
</button>

<hr>

</li>
`;

});

totalElement.innerHTML =
`Total: TZS ${total.toLocaleString()}`;

countElement.innerHTML =
count;

}

function checkoutWhatsApp(){

const name =
document.getElementById("customerName").value;

const phone =
document.getElementById("customerPhone").value;

const region =
document.getElementById("customerRegion").value;

const address =
document.getElementById("customerAddress").value;

if(cart.length===0){

alert("Cart is empty");

return;

}

let message =
"Hello Mabruck Perfumes%0A%0A";

cart.forEach(item=>{

message +=
`${item.name} x${item.quantity}%0A`;

});

let total =
cart.reduce(
(sum,item)=>
sum+(item.price*item.quantity),
0
);

message +=
`%0ATotal: TZS ${total.toLocaleString()}%0A%0A`;

message +=
`Name: ${name}%0A`;

message +=
`Phone: ${phone}%0A`;

message +=
`Region: ${region}%0A`;

message +=
`Address: ${address}`;

window.open(
"https://wa.me/255749056947?text="+message,
"_blank"
);

}

updateCart();