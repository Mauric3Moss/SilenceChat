document.addEventListener("DOMContentLoaded", () => {
  const socket = io();

  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("messages");

  // Prompt for username when joining
  const username = prompt("Please enter your username:") || "Anonymous";
  log("<br>Welcome to Vortex Chat!<br>Please be follow the rules, and listen to staff.")
  //const username = "user"
  socket.emit("username", username);
  // Handle form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = input.value;
    if (message !== "") {
      const data = { username, message }; // Include the username in the message data
      socket.emit("chat message", data); // Send the message to the server
      input.value = ""; // Clear the input field
    }
  });

  // Handle incoming messages
  socket.on("chat message", (data) => {
    const li = document.createElement("li");
    li.innerHTML = `<span style="color: ;">` + data.username + `</span> » ` + data.message
    messages.appendChild(li);
    updateScroll()
  });
  
  socket.on("blocked message", (data) => {
    if (data.username == username) {
      
    }
  });
  
  function log(msg){
    const li = document.createElement("li");
      li.style.textAlign = "center"
      li.innerHTML = msg
      messages.appendChild(li);
      updateScroll()
  }
  
  function updateScroll(){
    var element = document.getElementById("messages");
    element.scrollTop = element.scrollHeight;
}

  // Display user count
  const userCount = document.getElementById("user-count");

  // Handle user count update
  socket.on("user count", (count) => {
    userCount.textContent = `Users online: ${count}`;
  });

  const userNames = document.getElementById("user-usernames");

  socket.on("username", (usernames) => {
    userNames.innerHTML = "";
    const div = document.createElement("div");
    for (let i = 0; i < usernames.length; i++) {
        div.innerHTML += `${usernames[i]}<br>`
    }
    userNames.appendChild(div);
  });
  
  socket.on("disconnect", () => {
    alert("Disconnected")
    socket.disconnect()
  })
});
