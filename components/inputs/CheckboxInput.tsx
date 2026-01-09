import React from 'react';

interface CheckboxInputProps {
  label: string;
  required?: boolean;
  placeholder?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

const CheckboxInput: React.FC<CheckboxInputProps> = ({ label, required, placeholder, checked, onChange, error }) => {
  return (
    <div className="flex items-center mb-4">
      <input
        type="checkbox"
        className="mr-2"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-required={required}
        aria-invalid={!!error}
      />
      <label className="flex-1">
        {label}
        {required && <span className="text-red-500">*</span>}
        {placeholder && <span className="text-gray-500"> ({placeholder})</span>}
      </label>
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
};

export default CheckboxInput;