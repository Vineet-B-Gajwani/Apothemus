const WebSocket = require("ws");

const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY;

let io;

const ws = new WebSocket(
    `wss://ws.finnhub.io?token=${FINNHUB_API_KEY}`
);

function initializeSocketIO(socketIO) {
    io = socketIO;
}

ws.on("open", () => {
    console.log("Finnhub WebSocket connected");

    const stocks = [
        "AAPL",
        "MSFT",
        "NVDA",
        "TSLA",
        "AMZN"
    ];

    stocks.forEach((symbol) => {
        ws.send(JSON.stringify({
            type: "subscribe",
            symbol: symbol
        }));
    });

    console.log("Subscribed to:", stocks.join(", "));
});

ws.on("message", (data) => {
    const message = JSON.parse(data.toString());

    if (message.type === "trade" && io) {
        io.emit("stockUpdate", message);
    }

    console.log("Finnhub:", message);
});

ws.on("error", (error) => {
    console.error("Finnhub WebSocket error:", error.message);
});

ws.on("close", () => {
    console.log("Finnhub WebSocket disconnected");
});

module.exports = {
    initializeSocketIO
};