import { useEffect, useRef } from "react";
import { createChart } from "lightweight-charts";

export default function Chart({ coinId }) {
  const chartContainerRef = useRef();

  useEffect(() => {
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 450,
      layout: { background: { color: "#0d1117" }, textColor: "#fff" },
      grid: {
        vertLines: { color: "#222" },
        horzLines: { color: "#222" },
      },
    });

    const candleSeries = chart.addCandlestickSeries();

    fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/ohlc?vs_currency=inr&days=1`
    )
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((c) => ({
          time: c[0] / 1000,
          open: c[1],
          high: c[2],
          low: c[3],
          close: c[4],
        }));
        candleSeries.setData(formatted);
      });

    return () => chart.remove();
  }, [coinId]);

  return <div ref={chartContainerRef} className="w-full" />;
}
