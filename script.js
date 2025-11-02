// ================= PASSWORD GENERATOR =================
document.getElementById("generateBtn").addEventListener("click", generatePassword);

function generatePassword() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  let password = "";

  // Loop to generate a random 12-character password
  for (let i = 0; i < 12; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  // Display password
  document.getElementById("password").value = password;

  // Add a little animation
  document.getElementById("password").style.background = "#0ea5e9";
  setTimeout(() => {
    document.getElementById("password").style.background = "#334155";
  }, 800);
}

// ================= CONTACT FORM STORAGE =================
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Create object to store
  const contactData = { name, email, message };

  // Save to localStorage
  localStorage.setItem("contactInfo", JSON.stringify(contactData));

  alert("✅ Contact info saved successfully!");

  // Reset form
  form.reset();
});
