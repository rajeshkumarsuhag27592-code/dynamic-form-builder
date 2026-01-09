import React, { FC } from 'react';

interface NumberInputProps {
  label: string;
  required?: boolean;
  placeholder?: string;
  value: number;
  onChange: (value: number) => void;
  error?: string;
  min?: number;
  max?: number;
}

const NumberInput: FC<NumberInputProps> = ({
  label,
  required = false,
  placeholder,
  value,
  onChange,
  error,
  min,
  max,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(event.target.value);
    onChange(newValue);
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type="number"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        min={min}
        max={max}
        className={`mt-1 block w-full border ${
          error ? 'border-red-500' : 'border-gray-300'
        } rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-500 focus:ring-opacity-50`}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default NumberInput;