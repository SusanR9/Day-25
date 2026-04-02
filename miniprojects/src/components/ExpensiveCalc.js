import { useState, useMemo } from "react";

function ExpensiveCalc() {
  const [number, setNumber] = useState(1);
  const [count, setCount] = useState(0);

  const expensiveResult = useMemo(() => {
    console.log("Calculating...");
    let total = 0;

    for (let i = 0; i < 100000000; i++) {
      total += number;
    }

    return total;
  }, [number]);

  return (
    <div>
      <h2>Expensive Calculation</h2>

      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <button onClick={() => setNumber(number + 1)}>
        Change Number
      </button>

      <h3>Result: {expensiveResult}</h3>
    </div>
  );
}

export default ExpensiveCalc;