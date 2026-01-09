// Fetches the form schema from the remote mock API.
export async function fetchSchema(): Promise<any> {
  const url = 'https://mocki.io/v1/785fb08b-0435-4ba4-8dd4-17bb658262cd';

  // Local fallback schema (used if remote fetch fails)
  const fallbackSchema = {
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true, minLength: 2, placeholder: 'Jane Doe' },
      { name: 'age', label: 'Age', type: 'number', required: true, min: 18, max: 99, placeholder: '18' },
      { name: 'role', label: 'Role', type: 'select', required: true, options: ['Developer', 'Lawyer', 'Designer'] },
      { name: 'agree', label: 'Accept Terms', type: 'checkbox', required: true },
      { name: 'dob', label: 'Date of Birth', type: 'date', required: false },
    ],
  };

  try {
    const res = await fetch(url);
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      console.warn(`Remote schema fetch failed: ${res.status} ${res.statusText}`, text);
      return fallbackSchema;
    }
    const json = await res.json();
    // Basic shape check — if not the expected shape, use fallback
    if (!json || !Array.isArray(json.fields)) {
      console.warn('Remote schema shape unexpected, using fallback schema', json);
      return fallbackSchema;
    }
    return json;
  } catch (err: any) {
    console.error('fetchSchema error:', err);
    return fallbackSchema;
  }
}