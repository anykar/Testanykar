// ارسال پیام کاربر
function sendMessage() {
  const message = document.getElementById("message").value;
  const name = localStorage.getItem("anykar_name");
  const phone = localStorage.getItem("anykar_phone");

  if (!message || !name || !phone) return;

  fetch("https://script.google.com/macros/s/AKfycbwnXURJt7Xqs2e8OqrAI76vcQZrFzLPKC_mWlj7xwbRGQQawqgYCyOQjDiQD9NaOa3K/exec", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, phone, message })
  })
  .then(res => res.text())
  .then(result => {
    console.log("Response from server:", result);
    const chatBody = document.getElementById("chat-body");
    const msgElement = document.createElement("div");
    msgElement.textContent = "شما: " + message;
    chatBody.appendChild(msgElement);
    document.getElementById("message").value = "";
  })
  .catch(err => console.error("Error sending message:", err));
}

// نمایش فرم پیام اگر اطلاعات کاربر موجود بود
window.addEventListener("load", () => {
  if (localStorage.getItem("anykar_name") && localStorage.getItem("anykar_phone")) {
    document.getElementById("user-info").classList.add("hidden");
    document.getElementById("chat-input").classList.remove("hidden");
  }
});