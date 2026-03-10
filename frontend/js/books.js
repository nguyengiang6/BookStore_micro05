const API="http://localhost:8000/books/";

function loadBooks(){

fetch(API)
.then(res=>res.json())
.then(data=>{

let html="";

data.forEach(b=>{
html+=`
<div class="card">
<h3>${b.title}</h3>
<p>${b.author}</p>
<p>$${b.price}</p>
</div>
`
})

document.getElementById("books").innerHTML=html;

})

}

function addBook(){

fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
title:document.getElementById("title").value,
author:document.getElementById("author").value,
price:document.getElementById("price").value
})
}).then(loadBooks)

}

loadBooks()