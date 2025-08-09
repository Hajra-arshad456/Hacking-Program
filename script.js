async function hacker(target){

  let name = new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve("john_doe");
    },4000);
  });



  let pass = new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve("password123");
    },5000);
  });

let text =  document.getElementById("hack");

  function log(message){
    console.log(message);
    text.innerHTML += message + "<br>";
  }
  
  log("Initializing Hack Program........");
  let nameHack = await name;
 log("User name found: " + nameHack);
  log("Hacking Password.......");
  let passHack = await pass;
  log("Password hacked: " +passHack);
  log("Data Hacked Successfully");
  
}


function startHack() {
  let facebook = document.getElementById("checkFacebook").checked;
  let instagram = document.getElementById("checkInstagram").checked;
let phone = document.getElementById("checkPhone").checked
  if (!facebook && !instagram && !phone) {
    alert("Please select at least one target before hacking.");
    return;
  }

  if (facebook) hacker("Facebook");
  if (instagram) hacker("Instagram");
  if(phone) hacker("Phone Address");
}
