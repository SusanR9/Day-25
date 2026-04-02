import React, { useState } from "react";
import ChildComponent from "./ChildComponent";

function MemoExample() {
  const [count, setCount] = useState(0);

  console.log("Parent Rendered");

  return (
    <div>
      <h2>React.memo Example</h2>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <ChildComponent name="Honey" />
    </div>
  );
}

export default MemoExample;