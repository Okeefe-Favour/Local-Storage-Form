"use strict";
const form = document.querySelector(".signup-form");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const allErrors = document.querySelectorAll(".error");
console.log(
  form,
  fullNameInput,
  emailInput,
  usernameInput,
  passwordInput,
  confirmPasswordInput,
  allErrors,
);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Submitted");

  let userInfo; // used let here so we can reassign the variable again.

  let isFormValid = true; // we assume that the form is filled by the user.

  const fullName = fullNameInput.value;
  const email = emailInput.value;
  const username = usernameInput.value;
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  console.log(fullName, email, username, password, confirmPassword);
  // it simply saying that if the user  has any of this things it will simply show beacuse of certain characters that users possess
    if (fullName || email || username || password || confirmPassword) {
       
        // we reassign userinfo here  because we used  let, and it also holds the value of the user.
        
    userInfo = {
      fullName,
      email,
      username,
      password,
      confirmPassword,
    };
    }
    

    // this is when a user clicks submit without filling the form
  if (!userInfo) {
    allErrors.forEach((el) => {
      allErrors[0].textContent = "Full name is required";
      allErrors[1].textContent = "Email is required";
      allErrors[2].textContent = "Username is required";
      allErrors[3].textContent = "Password is required";
      allErrors[4].textContent = "Confirm Password is required";
      el.classList.add("active");
    });
    isFormValid = false;
    return;
    }
    
    //this simply states that if any of the fields are not filled it should pop-up an error message

    if (userInfo) {
      if (userInfo.fullName === "") {
        allErrors[0].classList.add("active");
        allErrors[0].textContent = "Full name is required";
        isFormValid = false;
      }
      if (userInfo.email === "") {
        allErrors[1].classList.add("active");
        allErrors[1].textContent = "Email is required";
        isFormValid = false;
      }

      if (userInfo.username === "") {
        allErrors[2].classList.add("active");
        allErrors[2].textContent = "Username is required";
        isFormValid = false;
      }

      if (userInfo.password === "") {
        allErrors[3].classList.add("active");
        allErrors[3].textContent = "Password is required";
        isFormValid = false;
      }

      if (userInfo.confirmPassword === "") {
        allErrors[4].classList.add("active");
        allErrors[4].textContent = "Confirm Password is required";
        isFormValid = false;
      }
//in this case if theres password and confirmpassword, then check if both password are the same.
      if (
        userInfo.password &&
        userInfo.confirmPassword &&
        userInfo.password !== userInfo.confirmPassword
      ) {
        allErrors[3].classList.add("active");
        allErrors[3].textContent = "Password does not match";
        allErrors[4].classList.add("active");
        allErrors[4].textContent = "Confirm Password does not match";
        isFormValid = false;
      }
    }

    if (!isFormValid) return;
    // to store info in local storage

const userInfoJSON = JSON.stringify(userInfo);

console.log(userInfo);
console.log(userInfoJSON);

localStorage.setItem("fullname", fullName);
localStorage.setItem("userInfo", userInfoJSON);

window.location.href = "welcome.html";

});
