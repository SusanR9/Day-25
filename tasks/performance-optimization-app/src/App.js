import logo from './logo.svg';
import './App.css';
import MemoExample from "./components/MemoExample";
import UseMemoExample from "./components/UseMemoExample";
import UseCallbackExample from "./components/UseCallbackExample";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Performance Optimization 🚀</h1>

      <hr />
      <MemoExample />

      <hr />
      <UseMemoExample />

      <hr />
      <UseCallbackExample />
    </div>
  );
}

export default App;
