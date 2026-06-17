async function login(){

const username =
document.getElementById("username").value;

const password =
document.getElementById("password").value;

try{

const res = await fetch(
"http://localhost:5000/api/auth/login",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
username,
password
})
}
);

const data = await res.json();

if(data.token){

localStorage.setItem(
"token",
data.token
);

window.location.href =
"dashboard.html";

}else{

alert("Invalid Login");

}

}catch(err){

console.log(err);

alert("Server Error");

}

}