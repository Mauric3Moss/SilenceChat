document.addEventListener("DOMContentLoaded", () => {
  const socket = io();

  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("messages");

  // Handle form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = input.value;
    socket.emit("chat message", message); // Send the message to the server
    input.value = ""; // Clear the input field
  });

  // Handle incoming messages
  socket.on("chat message", (msg) => {
    const li = document.createElement("li");
    const timestamp = new Date().toLocaleTimeString(); // Get the current timestamp
    li.innerHTML = `${msg} <span class="timestamp">(${timestamp})</span>`; // Wrap timestamp in a span with the timestamp class
    messages.appendChild(li);
  });
});
