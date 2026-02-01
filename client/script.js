
const API="http://localhost:5000/api";

function register(){
fetch(API+"/register",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
email:rEmail.value,
password:rPass.value
})
})
.then(res=>res.json())
.then(data=>rMsg.innerText=data.message);
}

function login(){
fetch(API+"/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
email:lEmail.value,
password:lPass.value
})
})
.then(res=>res.json())
.then(data=>{
lMsg.innerText=data.message;
if(data.message==="Login successful"){
localStorage.setItem("email",data.email);
window.location="portfolio.html";
}
});
}
