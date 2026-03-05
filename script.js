function checkCode(){

let password = document.getElementById("code").value;

if(password === "1001"){

document.getElementById("login").style.display = "none";
document.getElementById("letterPage").style.display = "block";

}else{

document.getElementById("error").innerText = "Hmm mali ata HAHAHA";

}

}