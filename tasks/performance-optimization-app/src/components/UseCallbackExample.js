import React, { useState, useCallback } from "react";

function UseCallbackExample() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Button Clicked");
  }, []);

  return (
    <div>
      <h2>useCallback Example</h2>

      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <ChildButton onClick={handleClick} />
    </div>
  );
}

const ChildButton = React.memo(({ onClick }) => {
  console.log("Child Button Rendered");

  return <button onClick={onClick}>Click Me</button>;
});

export default UseCallbackExample;