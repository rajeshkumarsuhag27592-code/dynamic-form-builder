'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Field = {
  name: string;
  label?: string;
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

type FormValues = Record<string, any>;

interface FormContextValue {
  schema?: Schema;
  setSchema: (s?: Schema) => void;
  formData: FormValues;
  setFormData: (updater: FormValues | ((prev: FormValues) => FormValues)) => void;
  errors: Record<string, string>;
  validateForm: (schemaOverride?: Schema) => boolean;
  reset: () => void;
}

// Export the context object so imports like `import { FormContext } from '.../context/FormContext'` work
export const FormContext = createContext<FormContextValue | undefined>(undefined);

function initFormData(schema?: Schema): FormValues {
  if (!schema) return {};
  return schema.fields.reduce<FormValues>((acc, f) => {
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
}

export function FormProvider({ children, initialSchema }: { children: ReactNode; initialSchema?: Schema }) {
  const [schema, setSchema] = useState<Schema | undefined>(initialSchema);
  const [formData, setFormDataState] = useState<FormValues>(() => initFormData(initialSchema));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setFormData = (updater: FormValues | ((prev: FormValues) => FormValues)) => {
    setFormDataState((prev) => (typeof updater === 'function' ? (updater as any)(prev) : updater));
  };

  const reset = () => {
    setFormDataState(initFormData(schema));
    setErrors({});
  };

  const validateForm = (schemaOverride?: Schema) => {
    const s = schemaOverride || schema;
    if (!s) return true;
    const next: Record<string, string> = {};

    for (const f of s.fields) {
      const val = formData[f.name];

      // required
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

      // number checks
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

      // length checks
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

      // select options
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

  // when schema changes, reset form data
  React.useEffect(() => {
    setFormDataState(initFormData(schema));
    setErrors({});
  }, [schema]);

  return (
    <FormContext.Provider value={{ schema, setSchema, formData, setFormData, errors, validateForm, reset }}>
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useFormContext must be used within FormProvider');
  return ctx;
}