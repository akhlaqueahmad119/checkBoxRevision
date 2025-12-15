import React, { useState } from 'react';

export default function App() {
  const options = ['Apple', 'Banana', 'Mango', 'Orange'];

  const [checked, setChecked] = useState([]); // store selected names

  const handleChange = (name) => {
    setChecked((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const handleSelectAll = () => {
    setChecked(options); // select all
  };

  const allSelected = checked.length === options.length;

  return (
    <div className="p-6 max-w-md mx-auto space-y-4">
      <h2 className="text-xl font-semibold">Dynamic Checkbox Counter</h2>

      {options.map((item) => (
        <label key={item} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={checked.includes(item)}
            onChange={() => handleChange(item)}
          />
          {item}
        </label>
      ))}

      <button
        onClick={handleSelectAll}
        disabled={allSelected}
        className="px-4 py-2 rounded bg-black text-white disabled:opacity-50"
      >
        Select All
      </button>

      <div className="mt-4">
        <p>
          <strong>Selected Count:</strong> {checked.length}
        </p>
        <p>
          <strong>Selected Names:</strong>{' '}
          {checked.length > 0 ? checked.join(', ') : 'None'}
        </p>
      </div>
    </div>
  );
}
