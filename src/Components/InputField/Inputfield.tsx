import React, { useState } from "react";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  type?: "text" | "password";
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  clearable?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  value = "",
  onChange,
  label,
  placeholder,
  //helperText,
  //errorMessage,
  disabled,
  invalid,
  //loading,
  type = "text",
  variant = "outlined",
  size = "md",
  clearable = false,
}) => {
  const [inputType, setInputType] = useState(type);

  // Variant styles
  const variantClasses: Record<string, string> = {
    filled: "bg-gray-100 border border-transparent focus:ring-2 focus:ring-blue-500",
    outlined: "border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500",
    ghost: "border-none bg-transparent focus:ring-1 focus:ring-blue-500",
  };

  // Size styles
  const sizeClasses: Record<string, string> = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2 text-base",
    lg: "px-4 py-3 text-lg",
  };

  return (
    <div className="flex flex-col gap-1 w-full max-w-md">
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}

      <div className="relative flex items-center">
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            block w-full rounded-md shadow-sm 
            ${variantClasses[variant]} 
            ${sizeClasses[size]} 
            ${disabled ? "bg-gray-200 cursor-not-allowed" : ""} 
            ${invalid ? "border-red-500 text-red-600" : ""}
          `}
        />

        {/* Clear button */}
        {clearable && value && !disabled && (
          <button
            type="button"
            onClick={() =>
              onChange?.({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>)
            }
            className="absolute right-2 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}

        {/* Password toggle */}
          {type === "password" && (
            <button
              type="button"
              onClick={() => setInputType(inputType === "password" ? "text" : "password")}
              className="absolute right-2 text-gray-400 hover:text-gray-600"
            >
              {inputType === "password" ? "👁" : "🙈"}
            </button>
          )}
          </div>
        </div>
        
        )}