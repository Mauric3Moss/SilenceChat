document.addEventListener("DOMContentLoaded", () => {
  const socket = io();

  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("messages");

// Prompt for username when joining
const username = prompt('Please enter your username:') || 'Anonymous';

// Handle form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const message = input.value;
  const data = { username, message }; // Include the username in the message data
  socket.emit('chat message', data); // Send the message to the server
  input.value = ''; // Clear the input field
});

// Handle incoming messages
socket.on('chat message', (data) => {
  const li = document.createElement('li');
  const messageContent = `${data.username}: ${data.message}`; // Display the username above the message
  li.textContent = messageContent;
  messages.appendChild(li);
});

  // Handle incoming messages
  socket.on("chat message", (msg) => {
    const li = document.createElement("li");
    const timestamp = new Date().toLocaleTimeString(); // Get the current timestamp
    li.innerHTML = `${msg} <span class="timestamp">(${timestamp})</span>`; // Wrap timestamp in a span with the timestamp class
    messages.appendChild(li);
  });
  // Display user count
  const userCount = document.getElementById("user-count");

  // Handle user count update
  socket.on("user count", (count) => {
    userCount.textContent = `Users online: ${count}`;
  });
});
