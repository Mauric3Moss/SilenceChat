var vortex_username;
var vortex_rank;
var user_id;
var user_key;
var database;
var username;

window.onmessage = function (e) {
    if (e.data && e.origin == "https://vortex-database-fetch.glitch.me/") {
      alert("recived account data")
      const getData = JSON.parse(e.data);
    database = getData;
    }
  };
  
  window.onmessage = function(e) {
    if (e.data && e.origin == "https://vortex-os.glitch.me/") {
    alert("Recived data from iframe")
    var user_data = e.data
    var fields = user_data.split('�');
    user_id = fields[0]
    user_key = fields[1]
    
    username = "[" getRank() + "]" +getUsername()
    }
  };
  
  function getUsername() {
  return  
  }
  
  function getRank(){
  return
  }


document.addEventListener("DOMContentLoaded", () => {
  const socket = io();

  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("messages");

  function connectSocket() {
  socket.emit("username", username); 
  }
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
    li.innerHTML =
      `<span style="color: ;">` + data.username + `</span> » ` + data.message;
    messages.appendChild(li);
    updateScroll();
  });

  socket.on("blocked message", (data) => {
    if (data.username == username) {
      const li = document.createElement("li");
      li.innerHTML = `<span style="color:red;">No Profanity!</span>`;
      messages.appendChild(li);
      updateScroll();
    }
  });

  function updateScroll() {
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
      div.innerHTML += `${usernames[i]}<br>`;
    }
    userNames.appendChild(div);
  });

  socket.on("disconnect", () => {
    alert("Disconnected");
    socket.disconnect();
  });
});
