document.addEventListener('DOMContentLoaded', () => {
  const socket = io();

  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('messages');

  // Handle form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = input.value;
    socket.emit('chat message', message); // Send the message to the server
    input.value = ''; // Clear the input field
  });

  // Handle incoming messages
  socket.on('chat message', (msg) => {
    const li = document.createElement('li');
    li.textContent = msg;
    messages.appendChild(li);
  });
});
