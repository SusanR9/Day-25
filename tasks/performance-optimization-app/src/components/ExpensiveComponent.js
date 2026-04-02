function ExpensiveComponent({ num }) {
  console.log("Calculating...");

  function slowFunction(n) {
    for (let i = 0; i < 1000000000; i++) {} // heavy loop
    return n * 2;
  }

  return <h3>Result: {slowFunction(num)}</h3>;
}

export default ExpensiveComponent;