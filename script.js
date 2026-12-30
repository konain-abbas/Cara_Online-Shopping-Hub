let products=[
{name:"Zahida Summer T-Shirt",brand:"adidas",price:80,img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80"},
{name:"Men Fashion T-Shirt",brand:"adidas",price:65,img:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80"},
{name:"Printed Summer Shirt",brand:"adidas",price:139,img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80"},
{name:"Floral Shirt",brand:"adidas",price:89,img:"https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80"},
{name:"Casual Shirt",brand:"adidas",price:99,img:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80"},
{name:"Denim Jacket",brand:"adidas",price:120,img:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80"},
{name:"Women Dress",brand:"adidas",price:110,img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80"},
{name:"Sneakers",brand:"adidas",price:150,img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"},
];
let cart=0, current=0;
function cardHTML(p,i){return `<div class="card" onclick="openDetail(${i})"><img src="${p.img}"><small>${p.brand}</small><h4>${p.name}</h4><div class="stars">★★★★★</div><div class="row"><span class="price">$${p.price}</span><span class="cart">🛒</span></div></div>`;}
document.getElementById('pro1').innerHTML=products.slice(0,4).map((p,i)=>cardHTML(p,i)).join('');
document.getElementById('pro2').innerHTML=products.slice(4,8).map((p,i)=>cardHTML(p,i+4)).join('');
function openDetail(i){current=i;document.getElementById('dImg').src=products[i].img;document.getElementById('dName').innerText=products[i].name;document.getElementById('dPrice').innerText="$"+products[i].price+".00";document.getElementById('dDesc').innerText="Premium quality 100% cotton shirt. Comfortable, stylish and perfect for summer. Available in all sizes.";document.getElementById('detail').style.display='flex';}
function closeDetail(){document.getElementById('detail').style.display='none';}
function addFromDetail(){cart++;document.getElementById('count').innerText=cart;alert(products[current].name+" added to cart!");closeDetail();}
