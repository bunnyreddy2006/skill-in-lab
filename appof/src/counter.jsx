import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  const buttonStyle = {
    padding: "10px 20px",
    margin: "10px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    color: "#fff",
  };

  return (
    <div style={{  }}>
      <h1>Counter: {count}</h1>
      <div>
        <button
          onClick={increment}
          style={{ ...buttonStyle,  }}
        >
          Increment
        </button>

        <button
          onClick={decrement}
          style={{ ...buttonStyle,  }}
        >
          Decrement
        </button>

        <button
          onClick={reset}
          style={{ ...buttonStyle,  }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
