import React, { useState } from "react";
import "./Calculator.css"; // Import CSS file

export default function Calculator() {
    document.title = "Simple Calculator";
    const [input1, setInput1] = useState("");
    const [input2, setInput2] = useState("");
    const [operator, setOperator] = useState("");
    const [result, setResult] = useState("");

    // Handle number click
    const handleNumberClick = (value) => {
        if (!operator && input1.length < 15) { // Limit input1 to 15 characters
            setInput1(input1 + value);
        } else if (operator && input2.length < 15) {
            setInput2(input2 + value);
        }
    };

    // Handle operator click
    const handleOperatorClick = (op) => {
        if (input1) setOperator(op);
    };

    // Calculate the result based on the inputs and operator
    const calculateResult = () => {
        let num1 = parseFloat(input1);
        let num2 = parseFloat(input2);
        let res = "";

        switch (operator) {
            case "+":
                res = num1 + num2;
                break;
            case "-":
                res = num1 - num2;
                break;
            case "×":
                res = num1 * num2;
                break;
            case "÷":
                res = num2 !== 0 ? num1 / num2 : "Error";
                break;
            default:
                res = "";
        }
        setResult(res);
    };

    // Format the result for better readability
    const formatResult = (res) => {
        if (typeof res === "number" && !isNaN(res)) {
            if (res.toString().includes("e")) {
                return res.toExponential(6); // Example: 1.000000e+30
            } else {
                return res.toLocaleString("en-US"); // Adds commas
            }
        }
        return res;
    };

    // Clear all inputs and result
    const clearAll = () => {
        setInput1("");
        setInput2("");
        setOperator("");
        setResult("");
    };

    // Handle backspace functionality
    const handleBackspace = () => {
        if (result) {
            // If result is showing, clear it first
            setResult("");
        } else if (input2) {
            setInput2(input2.slice(0, -1));
        } else if (operator) {
            setOperator("");
        } else if (input1) {
            setInput1(input1.slice(0, -1));
        }
    };

    return (
        <div className="calculator-container">
            <div className="calculator">
                {/* Display */}
                <div className="display">
                    {input1} {operator} {input2}
                    {result !== "" && <div className="result">= {formatResult(result)}</div>}
                </div>

                {/* Buttons */}
                <div className="buttons">
                    {/* Numbers */}
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
                        <button
                            key={num}
                            onClick={() => handleNumberClick(num.toString())}
                            className="btn number"
                        >
                            {num}
                        </button>
                    ))}

                    {/* backspace */}
                    <button onClick={handleBackspace} className="btn backspace">⌫</button>

                    {/* Operators */}
                    {["+", "-", "×", "÷"].map((op) => (
                        <button
                            key={op}
                            onClick={() => handleOperatorClick(op)}
                            className="btn operator">
                            {op}
                        </button>
                    ))}

                    {/* Equal & Clear */}
                    <button onClick={clearAll} className="btn clear">C</button>
                    <button onClick={calculateResult} className="btn equal">=</button>
                </div>
            </div>
        </div>
    );
}
