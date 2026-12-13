import { useState } from "react";
import "./TrafficLight.css";

const SIGNAL_INFO = {
  red: {
    message: "멈추세요!",
    next: "yellow",
    prev: "green",
  },
  yellow: {
    message: "주의하세요!",
    next: "green",
    prev: "red",
  },
  green: {
    message: "출발하세요!",
    next: "red",
    prev: "yellow",
  },
};

function TrafficLight() {
  const [signal, setSignal] = useState("red");

  const handleChangeSignal = () => {
    setSignal((prevSignal) => SIGNAL_INFO[prevSignal].next);
  };

  const handlePrevSignal = () => {
    setSignal((prevSignal) => SIGNAL_INFO[prevSignal].prev);
  };

  const handleReset = () => {
    setSignal("red");
  };

  return (
    <main className={`traffic-app signal-${signal}`}>
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${signal === "red" ? "active" : ""}`}></div>
        <div
          className={`light yellow ${signal === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${signal === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className={`message message-${signal}`}>
        {SIGNAL_INFO[signal].message}
      </p>

      <div className="actions">
        <button type="button" onClick={handlePrevSignal}>
          이전 신호
        </button>
        <button type="button" onClick={handleChangeSignal}>
          신호 변경하기
        </button>
        <button type="button" onClick={handleReset}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
