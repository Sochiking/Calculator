import React, { useState } from "react";
import "../Component/cal.css";

export default function Calculator() {
  const [input, setInput] = useState("0");

  const handleClick = (value) => {
    if (value === "=") {
      try {
        setInput(String(eval(input)));
      } catch (error) {
        setInput("Error");
      }
    } else if (value === "AC") {
      setInput("0");
    } else if (value === "DEL") {
      setInput((prev) =>
        prev.length > 1 ? prev.slice(0, -1) : "0"
      );
    } else if (value === "+/-") {
      try {
        setInput(String(-eval(input)));
      } catch (error) {
        setInput("Error");
      }
    } else {
      setInput((prev) =>
        prev === "0" ? value : prev + value
      );
    }
  };

  // query-like button list for easier rendering
  const rows = [
    ["AC", "DEL", "%", "/"],
    ["7", "8", "9", "*"],
    ["4", "5", "6", "+"],
    ["1", "2", "3", "-"],
    ["+/-", "0", ".", "="],
  ];

  return (
    <div className="calculator">
      <div className="display">
        <input type="text" value={input} placeholder="0" disabled />
      </div>

      {rows.map((row, rowIndex) => (
        <div className="row" key={rowIndex}>
          {row.map((btn, i) => (
            <button
              key={i}
              className={
                btn === "="
                  ? "ecBtn"
                  : ["AC", "DEL", "%", "/", "*", "+", "-", "+/-"].includes(btn)
                  ? "opr"
                  : ""
              }
              onClick={() => handleClick(btn)}
            >
              {btn === "+/-" ? "±" : btn}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
