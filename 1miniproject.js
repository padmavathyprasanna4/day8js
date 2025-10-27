// Username Generator
function generateUsername(firstName, lastName) {
  // Ensure input is valid
  if (!firstName || !lastName) {
    return "Please provide both first and last names.";
  }

  // Generate username
  let firstName1 = firstName.substring(0, 3).toLowerCase();
  let lastName1 = lastName.substring(0, 3).toLowerCase();
  let randomNum = Math.floor(Math.random() * 900) + 100; // Random number between 100–999

  let username = firstName1 + lastName1 + randomNum;
  return username;
}
console.log(generateUsername("Padma", "Kumar"));