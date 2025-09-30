const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });

wss.on("connection", (ws) => {
    console.log("Client connected");

    const interval = setInterval(() => {
        const count = Math.floor(Math.random() * 1000);
        ws.send(JSON.stringify({ count }));
    }, 2000);

    ws.on("close", () => {
        console.log("Client disconnected");
        clearInterval(interval);
    });

    ws.on("message", (msg) => {
        console.log("Received from client:", msg);
    });
});

console.log("WebSocket server running on ws://localhost:8080");
