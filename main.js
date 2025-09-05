import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Store connected users and their positions
const connectedUsers = new Map();

// Enable CORS for all routes
app.use(cors());
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(join(__dirname, 'public', 'index.html'));
});


io.on('connection', (socket) => {
  console.log('a user connected:', socket.id);

  // Add new user to the list with random position
  const randomX = Math.floor(Math.random() * 400) + 50; // 50-450 (leaving margin for avatar size)
  const randomY = Math.floor(Math.random() * 400) + 50; // 50-450 (leaving margin for avatar size)
  
  connectedUsers.set(socket.id, {
    id: socket.id,
    xpos: randomX,
    ypos: randomY
  });

  // Send current users list to the new client
  socket.emit('users_list', Array.from(connectedUsers.values()));
  
  // Inform other clients about the new connection
  socket.broadcast.emit('user_connected', connectedUsers.get(socket.id));

  // disconnect event
  socket.on('disconnect', () => {
    console.log('user disconnected:', socket.id);
    connectedUsers.delete(socket.id);
    socket.broadcast.emit('user_disconnected', { id: socket.id });
  });

  // A client is moving
  socket.on('movement', (data) => {
    console.log('movement data received:', data);
    
    // Update user position in server state
    if (connectedUsers.has(socket.id)) {
      connectedUsers.get(socket.id).xpos = data.xpos;
      connectedUsers.get(socket.id).ypos = data.ypos;
    }
    
    // Broadcast the movement data to all other clients
    socket.broadcast.emit('update_movement', {
      id: socket.id,
      xpos: data.xpos,
      ypos: data.ypos
    });
  });
});

// Export both app and server for testing and production use
export { app, server };
export default app;
