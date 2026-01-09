import React from 'react';
import TextInput from '../inputs/TextInput';
import NumberInput from '../inputs/NumberInput';
import SelectInput from '../inputs/SelectInput';
import CheckboxInput from '../inputs/CheckboxInput';
import DateInput from '../inputs/DateInput';
import { FieldConfig } from '../../types';

interface FieldRendererProps {
  field: FieldConfig;
  value: any;
  onChange: (value: any) => void;
  error?: string;
}

const FieldRenderer: React.FC<FieldRendererProps> = ({ field, value, onChange, error }) => {
  const renderField = () => {
    switch (field.type) {
      case 'text':
        return (
          <TextInput
            label={field.label}
            required={field.required}
            placeholder={field.placeholder}
            value={value}
            onChange={onChange}
            error={error}
          />
        );
      case 'number':
        return (
          <NumberInput
            label={field.label}
            required={field.required}
            min={field.min}
            max={field.max}
            value={value}
            onChange={onChange}
            error={error}
          />
        );
      case 'select':
        return (
          <SelectInput
            label={field.label}
            required={field.required}
            options={field.options}
            value={value}
            onChange={onChange}
            error={error}
          />
        );
      case 'checkbox':
        return (
          <CheckboxInput
            label={field.label}
            required={field.required}
            checked={value}
            onChange={onChange}
            error={error}
          />
        );
      case 'date':
        return (
          <DateInput
            label={field.label}
            required={field.required}
            value={value}
            onChange={onChange}
            error={error}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="field-renderer">
      {renderField()}
      {error && <span className="text-red-500">{error}</span>}
    </div>
  );
};

export default FieldRenderer;