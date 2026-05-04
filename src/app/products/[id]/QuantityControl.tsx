"use client";

import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

export default function QuantityControl({
  stock,
  onChange,
}: {
  stock: number;
  onChange: (q: number) => void;
}) {
  const [qty, setQty] = useState(1);

  const update = (val: number) => {
    if (val < 1 || val > stock) return;
    setQty(val);
    onChange(val);
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex border-2 rounded-lg overflow-hidden">
        <button onClick={() => update(qty - 1)} className="px-4 py-3">
          <FaMinus />
        </button>

        <input
          value={qty}
          readOnly
          className="w-16 text-center text-lg font-medium"
        />

        <button onClick={() => update(qty + 1)} className="px-4 py-3">
          <FaPlus />
        </button>
      </div>

      <span className="text-sm text-gray-500">{stock} available</span>
    </div>
  );
}