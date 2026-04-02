import { useState, useMemo } from "react";

function UseMemoExample() {
  const [count, setCount] = useState(0);
  const [num, setNum] = useState(1);

  const expensiveCalculation = useMemo(() => {
    console.log("useMemo calculating...");
    let result = 0;
    for (let i = 0; i < 100000000; i++) {
      result += num;
    }
    return result;
  }, [num]);

  return (
    <div>
      <h2>useMemo Example</h2>

      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <button onClick={() => setNum(num + 1)}>
        Change Number
      </button>

      <h3>Result: {expensiveCalculation}</h3>
    </div>
  );
}

export default UseMemoExample;