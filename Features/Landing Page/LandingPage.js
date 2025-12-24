"use strict";

$(function () {
  const form = $("#landingForm");
  const usernameInput = $("#username");
  const profilePicInput = $("#profilePicInput");

  form.on("submit", function (event) {
    event.preventDefault();

    const inputValue = usernameInput[0].value;
    const username = inputValue.trim();

    if (!username) {
      alert("Please enter a username");
      return;
    }

    const file = profilePicInput[0].files[0];

    // If user selected a file, convert to base64
    if (file) {
      const reader = new FileReader();

      reader.onload = function (e) {
        const result = e.target.result;
        const userData = {
          username: username,
          profilePic: result,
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
