// Palindrome Checker Function

function isPalindrome(str) {
  // Remove spaces and special characters, convert to lowercase
  const cleaned = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

  // Reverse the cleaned string
  const reversed = cleaned.split('').reverse().join('');

  // Check if palindrome
  if (cleaned === reversed) {
    return "Palindrome";
  } else {
    return "Not a Palindrome";
  }
}

// Example usage:
console.log(isPalindrome("madam"));               // Palindrome
console.log(isPalindrome("racecar"));             // Palindrome
console.log(isPalindrome("hello"));               // Not a Palindrome
console.log(isPalindrome("A man, a plan, a canal, Panama")); // Palindrome