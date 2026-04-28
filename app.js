import React, { useState, useEffect } from "react";

function App() {
  
  const [count, setCount] = useState(0);

 
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]); // dependency array

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
        Decrease
      </button>
    </div>
  );
}

export default App;