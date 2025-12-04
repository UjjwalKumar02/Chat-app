import WebSocket, { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface Database {
  socket: WebSocket;
  roomId: string;
}

let database: Database[] = [];

wss.on("connection", (socket) => {
  socket.on("message", (e) => {
    let requestData = JSON.parse(e.toString());

    if (requestData.type === "join") {
      database.push({
        socket,
        roomId: requestData.payload.roomId
      })
    }

    if (requestData.type === "chat") {
      database.forEach((db) => {
        if (db.roomId === requestData.payload.roomId) {
          db.socket.send(requestData.payload.message);
        }
      })
    }
  });

  // can join only one room and getting out of room closes the msg connection

  socket.on("close", (e) => {
    database.filter((db) => socket !== db.socket);
  });
});





















// interface JoinDb {
//   type: string;
//   payload: {
//     roomId: string
//   }
// }

// interface ChatDb {
//   type: string;
//   payload: {
//     message: string,
//     roomId: string,
//   }
// }