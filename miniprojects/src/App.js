import logo from './logo.svg';
import './App.css';
import ListFilter from "./components/ListFilter";
import CounterMemo from "./components/CounterMemo";
import SearchApp from "./components/SearchApp";
import ExpensiveCalc from "./components/ExpensiveCalc";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Performance Mini Projects 🚀</h1>

      <hr />
      <ListFilter />

      <hr />
      <CounterMemo />

      <hr />
      <SearchApp />

      <hr />
      <ExpensiveCalc />
    </div>
  );
}

export default App;
