import React from 'react';

export function useCounter(initalValue) {
  const [count, setCount] = React.useState(initalValue);
  const increament = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    setCount(count - 1);
  };
  const reset = () => {
    setCount(initalValue);
  };
  return { increament, decrement, reset, count };
}
