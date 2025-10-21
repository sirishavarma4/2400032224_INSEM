import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>useState Counter</h2>
      <h1>{count}</h1>
      <div>
        <button
          style={{ margin: "5px", padding: "10px 20px" }}
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>
        <button
          style={{ margin: "5px", padding: "10px 20px" }}
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </button>
        <button
          style={{ margin: "5px", padding: "10px 20px" }}
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
