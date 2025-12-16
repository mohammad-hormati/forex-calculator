import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [balance, setBalance] = useState<number>(10000);
  const [stopLoss, setStopLoss] = useState<number>(50);
  const [riskPercent, setRiskPercent] = useState<number>(1);
  const [pipValue, setPipValue] = useState<number>(10);
  const [lotSize, setLotSize] = useState<number>(0);

  useEffect(() => {
    if (balance > 0 && stopLoss > 0 && riskPercent > 0 && pipValue > 0) {
      const riskAmount = balance * (riskPercent / 100);
      const calculatedLotSize = riskAmount / (stopLoss * pipValue);
      setLotSize(calculatedLotSize);
    } else {
      setLotSize(0);
    }
  }, [balance, stopLoss, riskPercent, pipValue]);

  return (
    <div className="app">
      <h1>Forex Lot Size Calculator</h1>
      <div className="calculator">
        <div className="input-group">
          <label htmlFor="balance">Account Balance ($)</label>
          <input
            id="balance"
            type="number"
            value={balance}
            onChange={(e) => setBalance(Number(e.target.value))}
            min="0"
            step="0.01"
          />
        </div>
        <div className="input-group">
          <label htmlFor="stopLoss">Stop Loss (pips)</label>
          <input
            id="stopLoss"
            type="number"
            value={stopLoss}
            onChange={(e) => setStopLoss(Number(e.target.value))}
            min="0"
            step="0.01"
          />
        </div>
        <div className="input-group">
          <label htmlFor="riskPercent">Risk Percent (%)</label>
          <input
            id="riskPercent"
            type="number"
            value={riskPercent}
            onChange={(e) => setRiskPercent(Number(e.target.value))}
            min="0"
            max="100"
            step="0.01"
          />
        </div>
        <div className="input-group">
          <label htmlFor="pipValue">Pip Value per Lot ($)</label>
          <input
            id="pipValue"
            type="number"
            value={pipValue}
            onChange={(e) => setPipValue(Number(e.target.value))}
            min="0"
            step="0.01"
          />
        </div>
        <div className="result">
          <h2>Recommended Lot Size: {lotSize.toFixed(2)}</h2>
        </div>
      </div>
    </div>
  );
}

export default App;
