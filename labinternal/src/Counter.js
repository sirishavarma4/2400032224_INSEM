import React, { useState } from 'react';
import './Counter.css'; // optional styling file

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>useState Counter</h2>
      <h3>Current Value: {count}</h3>
      <div>
        <button 
          onClick={() => setCount(count + 1)} 
          style={{ margin: '5px', padding: '10px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          Increment
        </button>
        <button 
          onClick={() => setCount(count - 1)} 
          style={{ margin: '5px', padding: '10px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          Decrement
        </button>
        <button 
          onClick={() => setCount(0)} 
          style={{ margin: '5px', padding: '10px', backgroundColor: '#008CBA', color: 'white', border: 'none', borderRadius: '5px' }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
