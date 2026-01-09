import React from 'react';
import FormBuilder from '../components/FormBuilder';
import { fetchSchema } from '../lib/api';

export default async function Page() {
  try {
    const schema = await fetchSchema();
    return (
      <main className="p-6">
        <FormBuilder schema={schema} />
      </main>
    );
  } catch (err: any) {
    return (
      <main className="p-6">
        <div className="text-red-600">Error: {err?.message || 'Failed to fetch schema'}</div>
      </main>
    );
  }
}