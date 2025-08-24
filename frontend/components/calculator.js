'use client';
import { useState } from 'react';

export default function CalculatorPage() {
  const [result, setResult] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    // Example payload, replace with real form data
    const payload = {
      procedureId: 'YOUR_PROCEDURE_ID',
      destinationId: 'YOUR_DESTINATION_ID',
      stayDuration: 7,
      accommodationType: 'midRange',
      includeFlights: true,
      includeInsurance: true,
      fromCountry: 'US'
    };
    const res = await fetch('http://localhost:5000/api/calculator/estimate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    setResult(data);
  }

  return (
    <div>
      <h1>Medical Tourism Calculator</h1>
      <form onSubmit={handleSubmit}>
        {/* Add your form fields here */}
        <button type="submit">Calculate</button>
      </form>
      {result && (
        <pre>{JSON.stringify(result, null, 2)}</pre>
      )}
    </div>
  );
}