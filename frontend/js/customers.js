const API="http://localhost:8000/customers/";

function loadCustomers(){

fetch(API)
.then(res=>res.json())
.then(data=>{

let html="";

data.forEach(c=>{
html+=`
<div class="card">
<h3>${c.name}</h3>
<p>${c.email}</p>
</div>
`
})

document.getElementById("customers").innerHTML=html;

})

}

function addCustomer(){

fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name:document.getElementById("name").value,
email:document.getElementById("email").value
})
}).then(loadCustomers)

}

loadCustomers()