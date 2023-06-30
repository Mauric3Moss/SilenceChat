const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

// Serve static files from the "public" directory
app.use(express.static("public"));

let connectedUsers = 0; // Variable to track the number of connected users
let connectedUsersNames = [];

// Handle socket.io connections
io.on("connection", (socket) => {
  console.log("A user connected");
  connectedUsers++; // Increment the number of connected users
  // Emit the updated count to all connected clients
  io.emit("user count", connectedUsers);
  
  socket.on("username", (usernames) => {
    connectedUsersNames.push(usernames);
    io.emit("username", connectedUsersNames)
    console.log(connectedUsersNames)
  })
  
  // Handle incoming messages
  socket.on("chat message", (msg) => {
    console.log("Message received:", msg);
    io.emit("chat message", msg); // Broadcast the message to all connected clients
  });

  // Handle disconnections
  socket.on("disconnect", () => {
    console.log("A user disconnected");
    connectedUsersNames.splice(connectedUsers, 1)
    connectedUsers--; // Decrement the number of connected users
    
    // Emit the updated count to all connected clients
    io.emit("user count", connectedUsers);
    io.emit("usernames", connectedUsersNames)
  });
});

// Start the server
const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

