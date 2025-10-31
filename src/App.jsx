import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset, incrementByAmount } from './features/counter/counterSlice';
import { useState } from 'react';
const App = () => {
  const [Amount, setAmount] = useState(0)
  const count = useSelector((state) => state.counter.value);
  const Dispatch = useDispatch();
  const Increment = () => {
    Dispatch(increment());
  };
  const Decrement = () => {
    Dispatch(decrement());
  };
  const zero = () => {
    Dispatch(reset());
  };

  const handleIncrementByAmount = () => { 
    Dispatch(incrementByAmount(Amount))
    setAmount("")
  }

  return (
   <div className="w-screen h-screen flex flex-col justify-center items-center bg-pink-500 text-white">
  {/* Counter Display */}
  <h1 className="text-3xl font-semibold mb-6">Counter: {count}</h1>

  {/* Increment / Decrement / Reset Buttons */}
  <div className="flex gap-4 mb-6">
    <button
      onClick={Increment}
      className="px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-600 transition"
    >
      +
    </button>

    <button
      onClick={Decrement}
      className="px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-600 transition"
    >
      -
    </button>

    <button
      onClick={zero}
      className="px-6 py-3 rounded-full bg-red-500 hover:bg-red-600 transition"
    >
      Reset
    </button>
  </div>

  {/* Increment by Amount Section */}
  <div className="flex flex-col sm:flex-row items-center gap-4">
    <input
  type="number"
  placeholder="Enter amount..."
  value={Amount}
  onChange={(e) => setAmount(e.target.value)}
  className="px-4 py-2 w-48 sm:w-56 rounded-lg text-black outline-none border border-gray-300 shadow-md focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-200"
/>
    <button
      onClick={handleIncrementByAmount}
      className="px-6 py-3 rounded-full bg-green-500 hover:bg-green-600 transition"
    >
      Increment by Amount
    </button>
  </div>
</div>

  );
};

export default App;