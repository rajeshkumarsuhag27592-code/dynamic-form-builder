'use client';

import React, { useId } from 'react';

interface SelectInputProps {
  name: string;
  label?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  error?: string;
}

export default function SelectInput({
  name,
  label,
  required = false,
  placeholder,
  value,
  options,
  onChange,
  error,
}: SelectInputProps) {
  const id = useId();

  return (
    <div>
      {label && (
        <label htmlFor={id} className="block mb-1 font-medium">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className="w-full border rounded px-3 py-2"
      >
        <option value="">{placeholder ?? 'Select…'}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
    </div>
  );
}