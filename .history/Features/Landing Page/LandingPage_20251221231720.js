"use strict";

$(document).ready(function () {
  const form = $("#landingForm");
  const usernameInput = $("#username");
  const uploadBtn = $("#uploadBtn");
  const profilePicInput = $("#profilePicInput");
  const profilePicDisplay = $("#profilePicDisplay");

  let profilePicData = null;

  // Handle profile picture upload
  uploadBtn[0].addEventListener("click", function () {
    profilePicInput[0].click();
  });

  profilePicInput[0].addEventListener("change", function () {
    const file = this.files[0];
    
    if (file) {
      const reader = new FileReader();
      
      reader.onload = function (e) {
        profilePicData = e.target.result;
        
        // Display preview
        profilePicDisplay.html(
          `<img src="${profilePicData}" alt="Profile Preview" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`
        );
      };
      
      reader.readAsDataURL(file);
    }
  });

  // Handle form submission
  form[0].addEventListener("submit", function (event) {
    event.preventDefault();
    
    const username = usernameInput[0].value.trim();
    
    if (!username) {
      alert("Please enter a username");
      return;
    }

    // Create user data object
    const userData = {
      username: username,
      profilePic: profilePicData
    };

    // Store in sessionStorage using JSON.stringify
    const userDataString = JSON.stringify(userData);
    sessionStorage.setItem("userData", userDataString);

    // Submit form (will navigate to action URL)
    form[0].submit();
  });
});
