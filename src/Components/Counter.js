"use client";
import { useState } from "react";

export default function Counter() {
  const [val, setVal] = useState(0);

  const add = () => setVal(val + 1);
  const subtract = () => setVal(val - 1);

  return (
    <div className="bg-blue-400 h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-5xl font-bold">Counter Program</h2>
        <h2 className="text-5xl font-bold my-4">{val}</h2>

        <div className="space-x-3">
          <button
            onClick={add}
            className="bg-green-500 py-1 px-7 rounded-md text-white"
          >
            Add
          </button>
          <button
            onClick={subtract}
            className="bg-red-500 py-1 px-7 rounded-md text-white"
          >
            Subtract
          </button>
        </div>
      </div>
    </div>
  );
}
