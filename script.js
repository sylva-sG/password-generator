/* ===== Password Generator ===== */
const form = document.getElementById("generatorForm");
const passwordField = document.getElementById("password");
const strengthText = document.getElementById("strength");
const copyBtn = document.getElementById("copy");
const saveBtn = document.getElementById("save");

form.addEventListener("submit", e => {
  e.preventDefault();

  const length = document.getElementById("length").value;
  const useUpper = document.getElementById("upper").checked;
  const useNumbers = document.getElementById("numbers").checked;
  const useSymbols = document.getElementById("symbols").checked;

  let chars = "abcdefghijklmnopqrstuvwxyz";
  if (useUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (useNumbers) chars += "0123456789";
  if (useSymbols) chars += "!@#$%^&*()_+";

  const pwd = generatePassword(chars, length);
  passwordField.value = pwd;
  // Password strength
  if (pwd.length < 10) {
    strengthText.textContent = "Weak ❌";
    strengthText.style.color = "red";
  } else if (pwd.length < 14) {
    strengthText.textContent = "Medium ⚠️";
    strengthText.style.color = "orange";
  } else {
    strengthText.textContent = "Strong 🔒";
    strengthText.style.color = "lightgreen";
  }
});
function generatePassword(chars, length) {
  const array = new Uint32Array(length);
  window.crypto.getRandomValues(array);
  return Array.from(array, x => chars[x % chars.length]).join("");
}
// Copy button
copyBtn.onclick = () => {
  if (!passwordField.value) return;
  navigator.clipboard.writeText(passwordField.value);
  copyBtn.textContent = "Copied ✔";
  setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
};
/* ===== Vault Unlock ===== */
const unlockBtn = document.getElementById("unlock");
if (unlockBtn) {
  unlockBtn.onclick = () => {
    const master = masterInput.value;
    const data = JSON.parse(localStorage.getItem("vault")) || [];

    vaultLock.classList.add("hidden");
    vaultList.classList.remove("hidden");

    vaultList.innerHTML = "";
    data.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `Saved password (encrypted) — ${item.date}`;
      vaultList.appendChild(li);
    });
  };
}
  /* ===== Helper Function ===== */
function generatePassword(chars, length) {
  const array = new Uint32Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, x => chars[x % chars.length]).join("");
}
