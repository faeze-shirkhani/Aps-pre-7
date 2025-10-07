import React, { useState } from "react";

function Counter() {
  const [counter, setCounter] = useState(0);
  return (
    <>
      <p>Counter {counter}</p>
      <button onClick={() => setCounter((c1) => c1 + 1)}>increase</button>
      <button onClick={() => setCounter((c2) => c2 - 1)}>decrease</button>
      <button onClick={() => setCounter(() => 0)}>reset</button>
    </>
  );
}

export default Counter;
