import React from 'react';
import './style.css';
import { useCounter } from './useCounter';
export default function App() {
  const { increament, decrement, reset, count } = useCounter(0);
  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={increament}>Increase</button>
      <button onClick={decrement}>Decrease</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
