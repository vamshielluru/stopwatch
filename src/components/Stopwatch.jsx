import React, { useRef, useState, useEffect } from "react";
import "./Stopwatch.css";

function Stopwatch() {
  const [timer, setTimer] = useState(0);
  const intervalRef = useRef(null);

  function startTimer() {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
  }

  function stopTimer() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  function resetTimer() {
    stopTimer();
    setTimer(0);
  }

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="stopwatch-container">
      <h2 className="title">Stopwatch</h2>

      <div className="time">{timer}s</div>

      <div className="btn-group">
        <button className="btn start" onClick={startTimer}>Start</button>
        <button className="btn stop" onClick={stopTimer}>Stop</button>
        <button className="btn reset" onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
}

export default Stopwatch;