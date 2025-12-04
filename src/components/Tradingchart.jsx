import { useEffect, useRef } from "react";

export default function TradingViewChart({ coinId = "bitcoin" }) {
  const containerRef = useRef(null);
  const containerId = useRef(
    "tv_" + Math.random().toString(36).slice(2)
  ).current;

  const symbolMap = {
    bitcoin: "BINANCE:BTCUSDT",
    ethereum: "BINANCE:ETHUSDT",
    solana: "BINANCE:SOLUSDT",
    dogecoin: "BINANCE:DOGEUSDT",
    "matic-network": "BINANCE:MATICUSDT",
  };

  useEffect(() => {
    const symbol = symbolMap[coinId] || "BINANCE:BTCUSDT";

    function createWidget() {
      if (!window.TradingView) {
        console.error("TradingView script not loaded.");
        return;
      }

      new window.TradingView.widget({
        width: "100%",
        height: 500,
        symbol: symbol,
        interval: "60",
        timezone: "Asia/Kolkata",
        theme: "dark",
        style: "1",
        locale: "en",
        toolbar_bg: "#000000",
        container_id: containerId,
      });
    }

    // SCRIPT already present?
    const existingScript = document.getElementById("tradingview-script");

    if (!existingScript) {
      const script = document.createElement("script");
      script.id = "tradingview-script";
      script.src = "https://s3.tradingview.com/tv.js";
      script.async = true;

      script.onload = () => {
        createWidget();
      };

      script.onerror = () => {
        console.error("TradingView script failed to load.");
      };

      document.body.appendChild(script);
    } else {
      // Script already loaded earlier
      if (window.TradingView) createWidget();
      else existingScript.onload = () => createWidget();
    }

    return () => {
      const el = document.getElementById(containerId);
      if (el) el.innerHTML = "";
    };
  }, [coinId]);

  return <div id={containerId} ref={containerRef} className="w-full" />;
}
