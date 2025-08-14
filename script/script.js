var check = document.querySelector(".check");
var a = document.querySelector(".log");
var b = document.querySelector(".Reg");
check.addEventListener(
  "click",
  function () {
    check.style.color = "white";
    check.style.backgroundColor = "brown";
  },
  false
);
function log() {
  a.setAttribute("href", "login.html");
}
function Reg() {
  b.setAttribute("href", "Register.html");
}

// ////////////////////// data /////////////////////////////////////////////////////////////////
var Reginput = document.querySelectorAll(".Rinput");
var Loginput = document.querySelectorAll(".input");
var username = Reginput[0];
var password = Reginput[1];
function sendRegister() {
  if (Reginput[0].value === "" || Reginput[1].value === "")
    alert("Enter your Information First");
  else {
    localStorage.setItem("username", username.value);
    localStorage.setItem("password", password.value);
    alert("Register succefull");
  }
}
function sendLogIn() {
  var u = localStorage.getItem("username");
  var p = localStorage.getItem("password");
  if (Loginput[0].value === "" || Loginput[1].value === "") {
    alert("Enter your Information First");
  } else if (Loginput[0].value == u && Loginput[1].value == p) {
    alert("Log in successful");
  } else {
    alert("check you username or password");
  }
}
