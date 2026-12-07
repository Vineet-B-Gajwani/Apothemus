import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3002");

function LiveStocks() {
  const [stocks, setStocks] = useState({});

  useEffect(() => {
    socket.on("stockUpdate", (message) => {
      if (message.type !== "trade") return;

      message.data.forEach((trade) => {
        setStocks((prev) => ({
          ...prev,
          [trade.s]: {
            price: trade.p,
            volume: trade.v,
            time: trade.t
          }
        }));
      });
    });

    return () => {
      socket.off("stockUpdate");
    };
  }, []);

  return (
    <div>
      <h2>Live Stocks</h2>

      {Object.entries(stocks).map(([symbol, stock]) => (
        <div key={symbol}>
          <strong>{symbol}</strong> : ${stock.price}
        </div>
      ))}
    </div>
  );
}

export default LiveStocks;