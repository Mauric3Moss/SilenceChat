document.addEventListener("DOMContentLoaded", () => {
  const socket = io();

  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("messages");

  // Prompt for username when joining
  const username = prompt("Please enter your username:") || "Anonymous";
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
    } else {
      console.log("You cannot send an empty message.");
    }
  });

  // Handle incoming messages
  socket.on("chat message", (data) => {
    const li = document.createElement("li");
    const timestamp = new Date().toLocaleTimeString(); // Get the current timestamp
    li.innerHTML = `<span style="color: ${
      data.username.includes("--") ? "red" : "white"
    };">${data.username.replace("--", "")}</span>: ${
      data.message
    }`;
    messages.appendChild(li);
    updateScroll()
  });
  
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
      if (!usernames[i].includes("--")) {
        div.innerHTML += `${usernames[i]}<br>`;
      } else {
        let newName = usernames[i].replace("--", "");
        div.innerHTML += `<span style="color: red;">${newName}</span><br>`;
      }
    }
    userNames.appendChild(div);
  });
  
  socket.on("disconnect", () => {
    alert("Too many users active, disconnected. :)")
    socket.disconnect()
  })
});
