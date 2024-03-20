const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);
var profanity = require('@2toad/profanity').profanity;

// Serve static files from the "public" directory
app.use(express.static("public"));

let connectedUsers = 0; // Variable to track the number of connected users
let connectedUsersNames = [];
let connectedUsersIDs = [];

// Handle socket.io connections
io.on("connection", (socket) => {
  connectedUsers++; // Increment the number of connected users
  // Emit the updated count to all connected clients
  if(connectedUsers > 10000) { // ten thousand users online means that everyone gets kicked, however, this will never happen
    io.emit("disconnect")
  }
  io.emit("user count", connectedUsers);
  
  socket.on("username", (usernames) => {
    console.log(usernames + " " + socket.id + " connected.");
    io.emit("connection", usernames)
    connectedUsersIDs.push(socket.id);
    connectedUsersNames.push(usernames);
    // for(let i = 0; i < connectedUsersNames.length; i++) {
    //   if(connectedUsersNames[i].includes("--")) {
    //     connectedUsersNames[i].replace("--", "")
    //     const shuffled = shuffleString(connectedUsersNames[i]);
    //     connectedUsersNames[i] = shuffled;
    //   }
    // }
    io.emit("username", connectedUsersNames)
    console.log(connectedUsersNames)
  })
  
  // Handle incoming messages
  socket.on("chat message", (msg) => {
    console.log("Message received:", msg);
    if (profanity.exists(JSON.stringify(msg), true)){
    io.emit("blocked message", msg);
    } else {
    io.emit("chat message", msg); // Broadcast the message to all connected clients
    }
  });
  
  socket.on("command", (msg) => {
    console.log("Command received:", msg);
    if (profanity.exists(JSON.stringify(msg), true)){
    io.emit("blocked message", msg);
    } else {
    io.emit("command", msg); // Broadcast the message to all connected clients
    }
  });
  
  socket.on("restart", (msg) => {
    setTimeout(function () {
        // Listen for the 'exit' event.
        // This is emitted when our app exits.
        process.on("exit", function () {
          //  Resolve the `child_process` module, and `spawn`
          //  a new process.
          //  The `child_process` module lets us
          //  access OS functionalities by running any bash command.`.
          require("child_process")
            .spawn(
              process.argv.shift(),
              process.argv,
              {
                cwd: process.cwd(),
                detached: true,
                stdio: "inherit"
              }
            );
        });
        process.exit();
    }, 1000);
  });

  // Handle disconnections
  socket.on("disconnect", () => {
    const userIndex = connectedUsersIDs.indexOf(socket.id);
    const username = connectedUsersNames[connectedUsersIDs.indexOf(socket.id)]
    console.log(username + " " + socket.id + " disconnected.");
    
    io.emit("disconnection", username)
    connectedUsers--; // Decrement the number of connected users
    connectedUsersNames.splice(userIndex, 1); // 2nd parameter means remove one item only
    connectedUsersIDs.splice(userIndex, 1);
    
    // Emit the updated count to all connected clients
    io.emit("user count", connectedUsers);
    io.emit("username", connectedUsersNames)
  });
});

// Start the server
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

// function shuffleString(inputString) {
//   // Convert the string to an array of characters
//   const characters = inputString.split('');

//   // Perform Fisher-Yates shuffle algorithm
//   for (let i = characters.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [characters[i], characters[j]] = [characters[j], characters[i]];
//   }

//   // Join the shuffled characters back into a string
//   const shuffledString = characters.join('');

//   return shuffledString;
// }

var koda = process.env.Kodis