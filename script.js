function validateForm() {
  // Purpose: Validates signup form inputs for a climate action website
  // Author: Matt Villanueva Ticaro
  // Date: 4/17-18/2026

  // clear all previous errors
  document.getElementById("nameError").innerHTML = "";
  document.getElementById("birthError").innerHTML = "";
  document.getElementById("sexError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("userError").innerHTML = "";
  document.getElementById("passError").innerHTML = "";
  document.getElementById("confirmError").innerHTML = "";
  document.getElementById("dropdownError").innerHTML = "";
  document.getElementById("checkboxError").innerHTML = "";
  document.getElementById("frequencyError").innerHTML = "";
  document.getElementById("successMessage").innerHTML = "";

  let isValid = true; // flag checker

  // ---------------- PERSONAL INFO ----------------

  let fullName = document.getElementById("fullName").value.trim(); 
  if (fullName === "") { // ensure user enters a name (required field)
    document.getElementById("nameError").innerHTML = "Full name is required.";
    isValid = false;
  } 
  if (fullName !== "" && fullName.length < 2) { // prevent very short names which may be invalid
    document.getElementById("nameError").innerHTML = "Full name must be at least 2 characters.";
    isValid = false;
  }

  let birthdate = document.getElementById("birthdate").value;
  if (birthdate === "") { // ensure user enters a birthdate (required field)
    document.getElementById("birthError").innerHTML = "Birthdate is required.";
    isValid = false;
  } 
  if (birthdate !== "") {
    let age = new Date().getFullYear() - new Date(birthdate).getFullYear();
    if (age < 13) { // calculate age to enforce minimum age requirement (13+)
      document.getElementById("birthError").innerHTML = "You must be at least 13 years old.";
      isValid = false;
    }
  }

  // check radio buttons (sex)
  let sexOptions = document.getElementsByName("sex");
  let sexSelected = false;

  for (let i = 0; i < sexOptions.length; i++) { // loop through options to see if one is selected
    if (sexOptions[i].checked) {
      sexSelected = true;
    }
  }

  if (!sexSelected) {
    document.getElementById("sexError").innerHTML = "Please select your sex."; // require selection to ensure user provides this information
    isValid = false;
  }

  // email validation
  let email = document.getElementById("email").value.trim();
  if (email === "") {
    document.getElementById("emailError").innerHTML = "Email is required."; // ensure user enters an email (required field)
    isValid = false;
  }
  if (email !== "" && (email.length === 0 || !email.includes("@") || email.lastIndexOf(".") < email.indexOf("@"))) { // basic check for valid email format (must contain "@" and a "." after "@")
      document.getElementById("emailError").innerHTML = "Enter a valid email.";
      isValid = false;
  }

  // ---------------- ACCOUNT DETAILS ----------------

  let username = document.getElementById("username").value.trim(); // trim to prevent spaces from being counted as characters, which could lead to invalid usernames
  const lettersAndNumbers = /^[a-zA-Z0-9]+$/; // regex to ensure username only contains letters and numbers, which is a common requirement for usernames to prevent special characters that could cause issues in databases or URLs

  if (username === "") {
    document.getElementById("userError").innerHTML = "Username is required."; // ensure user enters a username (required field)
    isValid = false;
  } 
  if (username.length < 8 || username.length > 20) {
    document.getElementById("userError").innerHTML = "Username must be 8-20 characters."; // enforce length requirements to ensure usernames are not too short (which could be easily guessed) or too long (which could be cumbersome)
    isValid = false;
  } 
  if (username !== "" && !lettersAndNumbers.test(username)) {
    document.getElementById("userError").innerHTML = "Letters and numbers only."; // enforce character requirements to prevent special characters that could cause issues in databases or URLs
    isValid = false;
  }

  let password = document.getElementById("password").value;

  if (password === "") {
    document.getElementById("passError").innerHTML = "Password is required."; // ensure user enters a password (required field)
    isValid = false;
  }
  if (password !== "" && password.length < 10) {
    document.getElementById("passError").innerHTML = "At least 10 characters."; // enforce minimum length to encourage stronger passwords that are harder to guess
    isValid = false;
  }
  if (password !== "" && !/[A-Z]/.test(password)) {
    document.getElementById("passError").innerHTML += " Needs uppercase."; // enforce character requirements to encourage stronger passwords that include a mix of character types, making them harder to guess
    isValid = false;
  }
  if (password !== "" && !/[a-z]/.test(password)) {
    document.getElementById("passError").innerHTML += " Needs lowercase."; // enforce character requirements to encourage stronger passwords that include a mix of character types, making them harder to guess
    isValid = false;
  }
  if (password !== "" && !/[0-9]/.test(password)) {
    document.getElementById("passError").innerHTML += " Needs number."; // enforce character requirements to encourage stronger passwords that include a mix of character types, making them harder to guess
    isValid = false;
  }

  // confirm password match
  let confirmPassword = document.getElementById("confirmPassword").value;
  if (confirmPassword === "") {
  document.getElementById("confirmError").innerHTML = "Please confirm your password."; // ensure user confirms their password (required field) to prevent typos and ensure they know what their password is
  isValid = false;
  }

  if (confirmPassword !== "" && confirmPassword !== password) {
    document.getElementById("confirmError").innerHTML = "Passwords do not match."; // check that the confirmation password matches the original password to prevent typos and ensure the user knows what their password is
    isValid = false;
  }

  // ---------------- TOPIC QUESTIONS ----------------

  let favAction = document.getElementById("favAction").value;
  if (favAction === "") {
    document.getElementById("dropdownError").innerHTML = "Choose a climate action."; // ensure user selects an option from the dropdown (required field) to gather information about their interests and encourage engagement with the topic
    isValid = false;
  }

  // checkboxes loop
  let habits = document.getElementsByName("habits");
  let habitSelected = false;

  for (let i = 0; i < habits.length; i++) { // loop through checkboxes to see if at least one is selected, which encourages users to reflect on their current habits and promotes engagement with the topic of eco-friendly actions
    if (habits[i].checked) {
      habitSelected = true;
    }
  }

  if (!habitSelected) {
    document.getElementById("checkboxError").innerHTML = "Select at least one eco-friendly habit."; // require at least one selection to encourage users to reflect on their current habits and promotes engagement with the topic of eco-friendly actions
    isValid = false;
  }

  // radio (frequency)
  let frequencyOptions = document.getElementsByName("frequency");
  let frequencySelected = false;

  for (let i = 0; i < frequencyOptions.length; i++) { // loop through options to see if one is selected, which encourages users to reflect on how often they take climate action and promotes engagement with the topic
    if (frequencyOptions[i].checked) {
      frequencySelected = true;
    }
  }

  if (!frequencySelected) {
    document.getElementById("frequencyError").innerHTML = "Please select how often you take climate action."; // require selection to encourage users to reflect on how often they take climate action and promotes engagement with the topic
    isValid = false;
  }

  // success message
  if (isValid) {
    document.getElementById("successMessage").innerHTML = "Signup successful!"; // display success message if all validations pass to provide feedback to the user that their signup was successful
  }

  return isValid; // stop reload if false
}