const sendBtn = document.getElementById("sendBtn");
const msgInput = document.getElementById("msgInput");
const messages = document.getElementById("messages");

sendBtn.addEventListener("click", () => {
    const text = msgInput.value;

    if (text.trim() === "") return;

    const msg = document.createElement("div");
    msg.textContent = text;

    messages.appendChild(msg);

    msgInput.value = "";
});