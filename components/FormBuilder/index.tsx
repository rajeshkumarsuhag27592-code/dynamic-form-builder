'use client';

import React, { useEffect, useState } from 'react';
import FieldRenderer from './FieldRenderer';
import ModalPreview from './ModalPreview';
import ErrorMessage from './ErrorMessage';

type Field = {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  [k: string]: any;
};

type Schema = {
  fields: Field[];
};

const initFormData = (schema: Schema) =>
  schema.fields.reduce<Record<string, any>>((acc, f) => {
    switch (f.type) {
      case 'checkbox':
        acc[f.name] = false;
        break;
      case 'number':
        acc[f.name] = '';
        break;
      default:
        acc[f.name] = '';
    }
    return acc;
  }, {});

interface Props {
  schema: Schema;
}

const FormBuilder: React.FC<Props> = ({ schema }) => {
  const [formData, setFormData] = useState<Record<string, any>>(() => initFormData(schema));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    setFormData(initFormData(schema));
    setErrors({});
  }, [schema]);

  const handleChange = (field: string, value: any) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const validateForm = (): boolean => {
    const next: Record<string, string> = {};

    for (const f of schema.fields) {
      const val = formData[f.name];

      if (f.required) {
        const empty =
          val === undefined ||
          val === null ||
          (typeof val === 'string' && val.trim() === '') ||
          (Array.isArray(val) && val.length === 0) ||
          (f.type === 'checkbox' && !val);
        if (empty) {
          next[f.name] = `${f.label || f.name} is required`;
          continue;
        }
      }

      if (f.type === 'number' && val !== '') {
        const num = Number(val);
        if (Number.isNaN(num)) {
          next[f.name] = `${f.label || f.name} must be a number`;
          continue;
        }
        if (typeof f.min === 'number' && num < f.min) {
          next[f.name] = `${f.label || f.name} must be ≥ ${f.min}`;
          continue;
        }
        if (typeof f.max === 'number' && num > f.max) {
          next[f.name] = `${f.label || f.name} must be ≤ ${f.max}`;
          continue;
        }
      }

      if (typeof val === 'string' && val !== '') {
        if (typeof f.minLength === 'number' && val.length < f.minLength) {
          next[f.name] = `${f.label || f.name} must be at least ${f.minLength} characters`;
          continue;
        }
        if (typeof f.maxLength === 'number' && val.length > f.maxLength) {
          next[f.name] = `${f.label || f.name} must be at most ${f.maxLength} characters`;
          continue;
        }
      }

      if (f.type === 'select' && f.options && val) {
        if (!f.options.includes(val)) {
          next[f.name] = `${f.label || f.name} has an invalid selection`;
          continue;
        }
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsPreviewOpen(true);
    } else {
      const firstKey = Object.keys(errors)[0];
      const el = firstKey ? document.getElementById(firstKey) : null;
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit}>
        {schema.fields.map((field) => (
          <div key={field.name} className="mb-4" id={field.name}>
            <FieldRenderer
              field={field}
              value={formData[field.name]}
              onChange={(v: any) => handleChange(field.name, v)}
            />
            {errors[field.name] && <ErrorMessage message={errors[field.name]} />}
          </div>
        ))}
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>

      {isPreviewOpen && <ModalPreview data={formData} onClose={() => setIsPreviewOpen(false)} />}
    </div>
  );
};

export default FormBuilder;