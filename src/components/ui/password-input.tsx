"use client";

import { useState, forwardRef } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type Props = {
  name?: string;
  value?: string;
  onChange?: (val: string) => void;
  onBlur?: () => void;
  placeholder?: string;
};

const PasswordInput = forwardRef<HTMLInputElement, Props>(
  ({ name, value, onChange, onBlur, placeholder = "Enter password" }, ref) => {
    const [show, setShow] = useState(false);

    const safeValue = value ?? "";

    const checks = {
      length: safeValue.length >= 8,
      upper: /[A-Z]/.test(safeValue),
      number: /[0-9]/.test(safeValue),
      symbol: /[^A-Za-z0-9]/.test(safeValue),
    };

    const score = Object.values(checks).filter(Boolean).length;

    const strengthLabel = ["Too weak", "Weak", "Fair", "Good", "Strong"];
    const strengthColor = [
      "bg-gray-300",
      "bg-red-500",
      "bg-orange-400",
      "bg-yellow-400",
      "bg-green-500",
    ];

    const width = ["0%", "25%", "50%", "75%", "100%"];

    return (
      <div className="flex flex-col gap-3">

        <div className="relative">
          <input
            ref={ref} 
            name={name}
            type={show ? "text" : "password"}
            value={safeValue}
            onChange={(e) => onChange?.(e.target.value)}
            onBlur={onBlur}
            className="w-full border p-3 rounded pr-10 focus:ring-2 focus:ring-green-500"
            placeholder={placeholder}
            autoComplete="new-password"
          />

          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {show ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {/* strength */}
        <div className="flex items-center gap-2">
          <div className="w-full h-1 bg-gray-200 rounded overflow-hidden">
            <div
              className={`h-full ${strengthColor[score]}`}
              style={{ width: width[score] }}
            />
          </div>
          <span className="text-sm">{strengthLabel[score]}</span>
        </div>

      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;