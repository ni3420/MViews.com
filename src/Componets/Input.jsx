import React, {  forwardRef } from 'react';

const Input = forwardRef(({
    label,
    type = "text",
    placeholder,
    className = "",
    error,
    ...props
}, ref) => {

    return (
        <div className="w-full flex flex-col gap-1.5">
            {label && (
                <label 
                    
                    className="text-sm font-medium text-gray-700 cursor-pointer"
                >
                    {label}
                </label>
            )}
            
            <input
            
                type={type}
                ref={ref}
                placeholder={placeholder}
                className={`px-3 py-2 bg-white text-black outline-none focus:ring-2 focus:ring-blue-500 duration-200 border border-gray-300 rounded-lg w-full ${className} ${error ? "border-red-500" : ""}`}
                {...props}
            />

            {error && (
                <span className="text-xs text-red-500 mt-1">
                    {error}
                </span>
            )}
        </div>
    );
});

// Setting a display name is helpful for debugging
Input.displayName = "Input";

export default Input;