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
  username = strip(prompt("username:"));
  log(
    "<br><h2>Welcome to Silence!</h2><br><p>do /help for help<br><img width='100px' src=''><br>"
  );

  document.addEventListener("visibilitychange", (event) => {
    if (document.visibilityState == "visible") {
      document.title = "Silence";
      focus = true;
      newMsg = 0;
    } else {
      if (newMsg > 0) {
        document.title = "(" + newMsg + ") Silence";
        focus = false;
      }
    }
  });

  

  setTimeout(function () {
    if (
      username ==
      "M0ss_"
    ) {
      admin = true;
      username = `<span style="color: #ffffff; text-shadow:
    #a000cc 0px 0px 40px, #a000cc 0px 0px 30px,
    #a000cc 0px 0px 20px, #a000cc 0px 0px 10px,
    #a000cc 0px 0px 4px;">@localhost</span>`;
      setTimeout(function () {
        socket.emit("username", username);
      }, 1000);
    } 
    
    else if (
      username ==
      "Maurice_M0ss"
    ) {
      admin = true;
      username = `<span style="color: #000000; text-shadow:
    #00FFCD 0px 0px 40px, #00FFCD 0px 0px 30px,
    #00FFCD 0px 0px 20px, #00FFCD 0px 0px 10px,
    #00FFCD 0px 0px 4px;">@root</span>`;
      setTimeout(function () {
        socket.emit("username", username);
      }, 1000);
    } 
    
    else if (
      username ==
      "Gm@nchew"
    ) {
      admin = true;
      username = `<span style="color: #ffffff; text-shadow:
    #FF0000 0px 0px 40px, #FF0000 0px 0px 30px,
    #FF0000 0px 0px 20px, #FF0000 0px 0px 10px,
    #FF0000 0px 0px 4px;">gmanchew99</span>`;
      setTimeout(function () {
        socket.emit("username", username);
      }, 1000);
    } 
    else if (
      username ==
      "!fooshees"
    ) {
      admin = true;
      username = `<span style="color: #000000; text-shadow:
    #FF0000 0px 0px 40px, #FF0000 0px 0px 50px,
    #FF0000 0px 0px 20px, #FF0000 0px 0px 100px,
    #FF0000 0px 0px 25px;">The Wasty Woozler</span>`;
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
        log("/help | you need help");
        log("/msg [user] [message] | sends a private message to another user");
        log("/clear - clears chat history, but not for other users. only you");
        log("Root Commands:");
        log("/clearall - clears chat history for every user");
        log("/update [title] - forces all users to update");
        log("/log [message] - send system message");
        log("/restart - restarts server");
        log("/kick [user] [reason] - Force a user to disconnect");
        log("<br>");
      } else if (fields[0].substring(1) == "msg") {
        if (fields[1] && fields[2]) {
          const data = { username, message };
          socket.emit("command", data);
        } else {
          err("Invalid command: /msg [user] [message]");
        } } else if (fields[0].substring(1) == "clear") {
        document.getElementById("messages").innerHTML = "";
        log(
          "<br><h2>Welcome to Silence!</h2><br><p>do /help for help :D<br><img width='100px' src=''><br>"
        );
        log("Chat successfully cleared!");
      } else if (fields[0].substring(1) == "clearall") {
        if (admin) {
          const data = { username, message };
          socket.emit("command", data);
        } else {
          err("you do not have root permissions");
        }
      } else if (fields[0].substring(1) == "update") {
        if (admin) {
          const data = { username, message };
          socket.emit("command", data);
        } else {
          err("you do not have root permissions");
        }
      } else if (fields[0].substring(1) == "log") {
        if (admin) {
          const data = { username, message };
          socket.emit("command", data);
          input.value = message;
        } else {
          err("you do not have root permissions");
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
          err("you do not have root permissions");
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
          err("you do not have root permissions");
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
        "<br><h2>Welcome to Silence</h2><br><p>do /help for help :D<br><img width='100px' src=''><br>"
      );
      log("Chat cleared by " + data.username);
    } else if (fields[0].substring(1) == "restart") {
      err("<h1>SERVERS RESTARTING</h1>");
      input.disabled = true;
      input.placeholder = "thingy is restarting...";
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
      err("Silence Fool!");
    } else if (admin == true) {
      err(
        "'" +
          data.username +
          "' just sent a message that not apropriate"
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
    log(usernames + " connected. " + usersOnline + " Users online.");
  });
  socket.on("disconnection", (usernames) => {
    if (focus == false) {
      newMsg++;
    }
    log(usernames + " disconnected. " + (usersOnline - 1) + " Users online.");
  });

  socket.on("disconnect", () => {
    err("whoops! no connect D:");
    input.disabled = true;
    input.placeholder = "no work.";
    socket.disconnect();
  });
});
