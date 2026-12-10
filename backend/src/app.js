//setting the routes

import express from "express";

// import { postsRoutes } from "./routes/posts.js";
import { userRoutes } from './routes/users.js'
import { createServer } from 'node:http'
import { Server } from 'socket.io'

import { handleSocket } from './socket.js'
import bodyParser from "body-parser";
import cors from 'cors'

const app = express();
app.use(bodyParser.json())
app.use(cors())
// app.use(cors(
//   { origin: "http://localhost:5173",}
// ))

// postsRoutes(app);
userRoutes(app)

// home page route
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});
const server = createServer(app)
const io = new Server(server, {
  cors: {
    origin: '*',
  },
})
// io.on('connection', (socket) => {
//   console.log('user connected:', socket.id)
//   socket.on('disconnect', () => {
//     console.log('user disconnected:', socket.id)
//   })
// })

handleSocket(io)
export { server as app }
// export { app }


