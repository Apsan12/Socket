const http  = require('http');
const express = require('express');
const path = require('path');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
// handling the socket io connection
io.on('connection', (socket) => {
  socket.on('chat message', (msg) => {
   io.emit('chat message', msg);

  }     
  )
});
app.use(express.static(path.resolve("./public")));
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});
server.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});