
function showToast(type) {
let toastBox = document.getElementById("toastBox");
  let toast = document.createElement("div");
  toast.classList.add("toast", type);

  if (type === "success") {
    toast.innerHTML = "<p>✅ Successfully completed!</p>";
  }
  if (type === "error") {
    toast.innerHTML = "<p>❌ Something went wrong!</p>";
  }
  if (type === "warning") {
    toast.innerHTML = "<p>⚠️ Warning! Check again.</p>";
  }

  toastBox.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}
