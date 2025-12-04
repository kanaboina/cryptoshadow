import { useState } from 'react'
import './App.css'
import  Chart from './components/Chart.jsx'
import TradingViewChart from './components/Tradingchart.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <h1 className="text-1xl font-bold " >hello</h1> */}
      {/* <Chart coinId="bitcoin" /> */}
      <TradingViewChart coinId="bitcoin" />
    </>
  )
}

export default App
