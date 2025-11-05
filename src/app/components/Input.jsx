import React from "react";


const Input = React.forwardRef(({ label, error, ...props }, ref) => {
  return (
    <div className="flex flex-col">
      <label className="mb-2 font-medium">{label}</label>
      <input
        ref={ref}
        className={`border rounded-md p-2 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        {...props}
      />
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
