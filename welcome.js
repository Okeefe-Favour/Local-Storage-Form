"use strict";

const userFirstnameCont = document.getElementById("displayFullName");
const userFullNameCont = document.getElementById("displayNameValue");
const userEmailCont = document.getElementById("displayEmail");
const usernameCont = document.getElementById("displayUsername");
const userPasswordCont = document.getElementById("displayPassword");
console.log(userFirstnameCont, userEmailCont, usernameCont, userPasswordCont);

const userInfoStringified = localStorage.getItem("userInfo");
console.log(userInfoStringified);

// to change string to an object data
const userInfoParse = JSON.parse(userInfoStringified);

userFullNameCont.textContent = userInfoParse.fullName;
userEmailCont.textContent = userInfoParse.email;
usernameCont.textContent = userInfoParse.username;
userPasswordCont.textContent = userInfoParse.password;
userFirstnameCont.textContent = userInfoParse.fullName.split(" ")[0];
