document.addEventListener("DOMContentLoaded", () => {
  const socket = io();

  var hashResult;
  var admin = false;
  var newMsg = 0;
  var focus = true;
  var username;
  var usersOnline
  var lastMessage

  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("messages");

  input.focus();

  // Prompt for username when joining
  username = strip(prompt("userwast:"));
  log(
    "<br><h2>Welcome to Wastgog!</h2><br><p>Run '/help' for help.<br><img width='100px' src=''><br>"
  );

  document.addEventListener("visibilitychange", (event) => {
    if (document.visibilityState == "visible") {
      document.title = "Wastgog";
      focus = true;
      newMsg = 0;
    } else {
      if (newMsg > 0) {
        document.title = "(" + newMsg + ") Wastgog";
        focus = false;
      }
    }
  });

  

  setTimeout(function () {
    if (
      username ==
      "!wastmod"
    ) {
      admin = true;
      username = `<span style="color: #ffffff; text-shadow:
    #a000cc 0px 0px 40px, #a000cc 0px 0px 30px,
    #a000cc 0px 0px 20px, #a000cc 0px 0px 10px,
    #a000cc 0px 0px 4px;">Wastmaster</span>`;
      setTimeout(function () {
        socket.emit("username", username);
      }, 1000);
    } 
    
    else if (
      username ==
      "!wastgod"
    ) {
      admin = true;
      username = `<span style="color: #ffffff; text-shadow:
    #a000cc 0px 0px 40px, #a000cc 0px 0px 30px,
    #a000cc 0px 0px 20px, #a000cc 0px 0px 10px,
    #a000cc 0px 0px 4px;">Wastgod</span>`;
      setTimeout(function () {
        socket.emit("username", username);
      }, 1000);
    } 
    
    else if (username == "null" || username == "") {
      username = "Unknown";
      socket.emit("username", username);
    } else {
      username = username.replaceAll(" ", "_")
      username = username.replaceAll("/", "&#92;")
      socket.emit("username", username);
    }
  }, 50);

  // Handle form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (admin == false) {
      input.value = strip(input.value);
    }
    const message = input.value;
    if (message.substring(0, 1) == "/") {
      input.value = "";
      var fields = message.split(" ");
      if (fields[0].substring(1) == "help") {
        log("<br>");
        log("HELP MENU");
        log("--------------------------------------------------------------");
        log("/help - Opens help menu");
        log("/msg [user] [message] - Send a private message to another user");
        log("/s [message] - Send a message to all online staff");
        log("/clear - Clears chat history for ONLY you");
        log("STAFF ONLY COMMANDS:");
        log("/clearall - Clears chat history for everyone");
        log("/update [title] - Forces all users to update");
        log("/log [message] - Logs a system message to all users");
        log("/restart - Restarts chat servers");
        log("/kick [user] [reason] - Kickes a user from the server");
        log("--------------------------------------------------------------");
        log("<br>");
      } else if (fields[0].substring(1) == "msg") {
        if (fields[1] && fields[2]) {
          const data = { username, message };
          socket.emit("command", data);
        } else {
          err("Invalid command: /msg [user] [message]");
        }
      } else if (fields[0].substring(1) == "gamemode") {
        err("This is not minecraft lol");
      } else if (fields[0].substring(1) == "s") {
        if (fields[1]) {
          const data = { username, message };
          socket.emit("command", data);
        } else {
          err("Invalid command: /s [message]");
        }
      } else if (fields[0].substring(1) == "clear") {
        document.getElementById("messages").innerHTML = "";
        log(
          "<br><h2>Welcome to Wastgog!</h2><br><p>Run '/help' for help.<br><img width='100px' src=''><br>"
        );
        log("Chat successfully cleared!");
      } else if (fields[0].substring(1) == "clearall") {
        if (admin) {
          const data = { username, message };
          socket.emit("command", data);
        } else {
          err("You don't have permission to run this command.");
        }
      } else if (fields[0].substring(1) == "update") {
        if (admin) {
          const data = { username, message };
          socket.emit("command", data);
        } else {
          err("You don't have permission to run this command.");
        }
      } else if (fields[0].substring(1) == "log") {
        if (admin) {
          const data = { username, message };
          socket.emit("command", data);
          input.value = message;
        } else {
          err("You don't have permission to run this command.");
        }
      } else if (fields[0].substring(1) == "restart") {
        if (admin) {
          if (fields[1] == "confirm") {
            const data = { username, message };
            socket.emit("command", data);
            socket.emit("restart");
          } else {
            err("Please run /restart confirm to confirm server restart.");
          }
        } else {
          err("You don't have permission to run this command.");
        }
      } else if (fields[0].substring(1) == "kick") {
        if (admin) {
          if (fields[1]) {
            const data = { username, message };
            socket.emit("command", data);
          } else {
            err("Invalid command: /kick [user] [reason]");
          }
        } else {
          err("You don't have permission to run this command.");
        }
      } else {
        err("Invalid command: Type /help for help.");
      }
    } else {
      if (message !== "") {
        if (message == lastMessage && admin == false) {
          err("Don't say the same thing twice.")
          input.value = "";
        } else {
          const data = { username, message }; // Include the username in the message data
        socket.emit("chat message", data); // Send the message to the server
        input.value = ""; // Clear the input field
        lastMessage = message
        }
      }
      if (admin == false) {
        input.disabled = true;
        input.placeholder = "Please wait before sending another message.";

        setTimeout(function () {
          input.disabled = false;
          input.placeholder = "Type a message...";
          input.focus();
        }, 1000);
      }
    }
  });

  function strip(html) {
    if (admin) {
      return html;
    } else {
      let doc = new DOMParser().parseFromString(html, "text/html");
      return doc.body.textContent || "";
    }
  }

  socket.on("command", (data) => {
    const message = data.message;
    var fields = message.split(" ");
    if (fields[0].substring(1) == "msg") {
      var msg_message = String(fields.slice(Math.max(fields.length - 100, 2)));
      if (fields[1] == username) {
        log(
          "MSG: [" +
            data.username +
            " → You] » " +
            msg_message.replaceAll(",", " ")
        );
      } else if (data.username == username) {
        log(
          "MSG: [You → " + fields[1] + "] » " + msg_message.replaceAll(",", " ")
        );
      } else if (admin == true) {
        log(
          "MSG: [" +
            data.username +
            " → " +
            fields[1] +
            "] » " +
            msg_message.replaceAll(",", " ")
        );
      }
    } else if (fields[0].substring(1) == "s") {
      var msg_message = String(fields.slice(Math.max(fields.length - 100, 1)));
      if (admin == true) {
        log(
          "STAFF MSG: [" +
            data.username +
            " → ALL STAFF] » " +
            msg_message.replaceAll(",", " ")
        );
      } else if (data.username == username) {
        log(
          "STAFF MSG: [You → ALL STAFF] » " + msg_message.replaceAll(",", " ")
        );
      }
    } else if (fields[0].substring(1) == "update") {
      var msg_message = String(fields.slice(Math.max(fields.length - 100, 1)));
      err("<br>UPDATE IN PROGRESS");
      err(msg_message.replaceAll(",", " ") + "<br>");
      err("--------------------------------------------------------------");
      input.disabled = true;
      input.placeholder = "Update in progress.";
      setTimeout(function () {
        err("Updating in 5...");
        setTimeout(function () {
          err("Updating in 4...");
          setTimeout(function () {
            err("Updating in 3...");
            setTimeout(function () {
              err("Updating in 2...");
              setTimeout(function () {
                err("Updating in 1...");
                setTimeout(function () {
                  err("Updating...");
                  err(
                    "--------------------------------------------------------------"
                  );
                  window.location.reload();
                }, 1000);
              }, 1000);
            }, 1000);
          }, 1000);
        }, 1000);
      }, 2000);
    } else if (fields[0].substring(1) == "log") {
      var msg_message = String(fields.slice(Math.max(fields.length - 100, 1)));
      log(msg_message.replaceAll(",", " "));
    } else if (fields[0].substring(1) == "kick") {
      var msg_message = String(fields.slice(Math.max(fields.length - 100, 2)));
      if (strip(username) == fields[1]) {
        err(data.username + " kicked you from the server.");
        if (fields[2]) {
          err("Reason: " + msg_message.replaceAll(",", " "));
        }
        socket.disconnect()
      } else {
        err(data.username + " kicked " + fields[1] + " from the server.");
      }
    } else if (fields[0].substring(1) == "clearall") {
      document.getElementById("messages").innerHTML = "";
      log(
        "<br><h2>Welcome to Wastgog!</h2><br><p>Run '/help' for help.<br><img width='100px' src=''><br>"
      );
      log("Chat cleared by " + data.username);
    } else if (fields[0].substring(1) == "restart") {
      err("<h1>SERVERS RESTARTING</h1>");
      input.disabled = true;
      input.placeholder = "Servers Restarting...";
      socket.disconnect();
    }
  });

  // Handle incoming messages
  socket.on("chat message", (data) => {
    if (focus == false) {
      newMsg++;
    }
    const li = document.createElement("li");
    li.innerHTML =
      `<span style="color: ;">` + data.username + `</span> » ` + data.message;
    messages.appendChild(li);
    updateScroll();
  });

  socket.on("blocked message", (data) => {
    if (data.username == username) {
      err("Swearing is not allowed!");
    } else if (admin == true) {
      err(
        "'" +
          data.username +
          "' just sent a message that triggered our profanity filter!"
      );
      err('"' + data.message + '"');
    }
  });

  function log(msg) {
    const li = document.createElement("li");
    li.style.textAlign = "center";
    li.innerHTML = msg;
    messages.appendChild(li);
    updateScroll();
  }

  function err(msg) {
    const li = document.createElement("li");
    li.style.textAlign = "center";
    li.innerHTML =
      `
      <span style="color: #ff0000">
      ` +
      msg +
      `</span>`;
    messages.appendChild(li);
    updateScroll();
  }

  function success(msg) {
    const li = document.createElement("li");
    li.style.textAlign = "center";
    li.innerHTML =
      `
      <span style="color: #00ff00">
      ` +
      msg +
      `</span>`;
    messages.appendChild(li);
    updateScroll();
  }

  function updateScroll() {
    var element = document.getElementById("messages");
    element.scrollTop = element.scrollHeight;
  }

  // Display user count
  const userCount = document.getElementById("user-count");

  // Handle user count update
  socket.on("user count", (count) => {
    userCount.textContent = `Users online: ${count}`;
    usersOnline = count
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

  socket.on("connection", (usernames) => {
    if (focus == false) {
      newMsg++;
    }
    log(usernames + " connected. " + usersOnline + " users online.");
  });
  socket.on("disconnection", (usernames) => {
    if (focus == false) {
      newMsg++;
    }
    log(usernames + " disconnected. " + (usersOnline - 1) + " users online.");
  });

  socket.on("disconnect", () => {
    err("You disconnected from the server.");
    input.disabled = true;
    input.placeholder = "Not connected to server. Try reloading the page.";
    socket.disconnect();
  });
});
