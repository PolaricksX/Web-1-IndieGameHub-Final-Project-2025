"use strict";

$(document).ready(function () {
  const form = $("#landingForm");
  const usernameInput = $("#username");
  const profilePicInput = $("#profilePicInput");

  // Handle form submission
  form[0].addEventListener("submit", function (event) {
    event.preventDefault();

    const username = usernameInput[0].value.trim();

    if (!username) {
      alert("Please enter a username");
      return;
    }

    const file = profilePicInput[0].files[0];

    // If user selected a file, convert to base64
    if (file) {
      const reader = new FileReader();

      reader.onload = function (e) {
        const userData = {
          username: username,
          profilePic: e.target.result,
        };

        const userDataString = JSON.stringify(userData);
        sessionStorage.setItem("userData", userDataString);

        window.location.href = "../Library/Index.html";
      };

      reader.readAsDataURL(file);
    } else {
      // No profile pic selected
      const userData = {
        username: username,
        profilePic: null,
      };

      const userDataString = JSON.stringify(userData);
      sessionStorage.setItem("userData", userDataString);

      window.location.href = "../Library/Index.html";
    }
  });
});
