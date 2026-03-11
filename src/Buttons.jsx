import React from "react";

const buttonValues = [
  "7","8","9","/",
  "4","5","6","*",
  "1","2","3","-",
  "0","00","%","+",
  "CLR","DEL",".","="
];

const Buttons = ({ onButtonClick }) => {
  return (
    <div style={{display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px"}}>
      {buttonValues.map((btn) => (
        <button key={btn} onClick={() => onButtonClick(btn)}
          style={{
            padding: "15px",
            fontSize: "1.2rem",
            borderRadius: "8px",
            border:"none",
            cursor: "pointer",
            color:"white",
            background: "#222",
            boxShadow:"2px 2px 10px black"
            
          }}
        >
          {btn}
        </button>
      ))}
    </div>
  );
};

export default Buttons;
