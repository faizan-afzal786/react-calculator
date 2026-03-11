import React, { useState } from "react";
import Display from "./Display";
import Buttons from "./Buttons";

const App = () => {
  const [value, setValue] = useState("");

  const handleButtonClick = (buttonName) => {

    if (buttonName === "CLR") {
      setValue("");
      return;
    }

    if (buttonName === "DEL") {
      setValue(prev => prev.slice(0, -1));
      return;
    }

    if (buttonName === "=") {
      try {
        const result = Function(`return ${value}`)();
        setValue(String(result));
      } catch {
        setValue("Error");
      }
      return;
    }

    if (buttonName === "Rem") {
      setValue(prev => String(Number(prev) / 100));
      return;
    }

    if (buttonName === "x") {
      setValue(prev => prev + "*");
      return;
    }

    if (buttonName === "Div") {
      setValue(prev => prev + "/");
      return;
    }

    if (buttonName === "+") {
      setValue(prev => prev + "+");
      return;
    }

    if (buttonName === "-") {
      setValue(prev => prev + "-");
      return;
    }

    setValue(prev => prev + buttonName);
  };

  return (
    <div
      style={{
        width: "300px",
        margin: "50px auto",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "2px 2px 10px black",
      }}
    >
      <Display value={value} />
      <Buttons onButtonClick={handleButtonClick} />
    </div>
  );
};

export default App;

































// export default App;
// import React, { useState } from "react";
// import Display from "./Display";
// import Buttons from "./Buttons";

// const App = () => {
//   const [value, setValue] = useState("");

//   // Function to check if a character is an operator
//   const isOperator = (char) => {
//     return char === "+" || char === "-" || char === "*" || char === "/" || char === "%";
//   };

//   const handleButtonClick = (buttonName) => {
//     console.log(buttonName);
//     console.log("Entered Value is: ", buttonName);

//     if (buttonName === "CLR") {
//       setValue("");
//     } 
//     else if (buttonName === "DEL") {
//       setValue(prev => prev.slice(0, -1));
//     } 
//     else if (buttonName === "=") {
//       try {
//         // Check if last character is an operator
//         if (value === "" || isOperator(value[value.length - 1])) return;

//         const result = eval(value);
//         setValue(String(result));
//       } catch {
//         setValue("Error");
//       }
//     } 
//     else if (isOperator(buttonName)) {
//       const lastChar = value[value.length - 1];
//       if (isOperator(lastChar)) return; // prevent two operators in a row

//       setValue(prev => prev + buttonName);
//     } 
//     else {
//       setValue(prev => prev + buttonName);
//     }
//   };

//   return (
//     <div style={{
//       width: "300px",
//       margin: "50px auto",
//       padding: "20px",
//       borderRadius: "10px",
//       boxShadow:"2px 2px 10px black"
//     }}>
//       <Display value={value} />
//       <Buttons onButtonClick={handleButtonClick} />
//     </div>
//   );
// };

// export default App;

























// import React, { useState } from "react";
// import Display from "./Display";
// import Buttons from "./Buttons";

// const App = () => {
//   const [value, setValue] = useState("");

//   const handleButtonClick = (buttonName) => {

//       console.log(buttonName)
//       console.log("Entered Value is: ", buttonName)
//     if (buttonName === "CLR") {
//       setValue("");
//     }

//     else if (buttonName === "DEL") {
//       setValue(prev => prev.slice(0, -1));
//     }

//     else if (buttonName === "=") {
//       try {
//         if (value === "" || "+-*/%".includes(value.slice(-1)));
//         const result = eval(value);
//         setValue(String(result));
//       } catch {
//         setValue("Error");
//       }
//     }

//     else if (
//       buttonName === "+" || buttonName === "-" || buttonName === "*" || buttonName === "/" || buttonName === "%"
//       ) {

//       const lastChar = value[value.length - 1];
//       if ("+-*/%".includes(lastChar)) return;

//       setValue(prev => prev + buttonName);
//     }

//     else {
//       setValue(prev => prev + buttonName);
//     }
//   };

//   return (
//     <div style={{
//       width: "300px",
//       margin: "50px auto",
//       padding: "20px",
//       // border: "2px solid #000000ff",
//       borderRadius: "10px",
//       boxShadow:"2px 2px 10px black"
//     }}>
//       <Display value={value} />
//       <Buttons onButtonClick={handleButtonClick} />
//     </div>
//   );
// };

// export default App;
