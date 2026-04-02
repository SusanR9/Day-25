import React, { useState, useCallback } from "react";

const Button = React.memo(({ onClick }) => {
  console.log("Button Rendered");

  return <button onClick={onClick}>Increment</button>;
});

function CounterMemo() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div>
      <h2>Counter Memo</h2>
      <h3>Count: {count}</h3>

      <Button onClick={increment} />
    </div>
  );
}

export default CounterMemo;