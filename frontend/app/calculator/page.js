'use client';
import { useState, useEffect } from 'react';

export default function CalculatorPage() {
  const [procedures, setProcedures] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [form, setForm] = useState({
    procedureId: '',
    destinationId: '',
    stayDuration: 7,
    accommodationType: 'midRange',
    includeFlights: true,
    includeInsurance: true,
    fromCountry: 'US'
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch procedures and destinations from backend API (optional)
  useEffect(() => {
    // Uncomment and update URLs if you have these endpoints
    // fetch('http://localhost:5000/api/calculator/procedures')
    //   .then(res => res.json())
    //   .then(data => setProcedures(data));
    // fetch('http://localhost:5000/api/calculator/destinations')
    //   .then(res => res.json())
    //   .then(data => setDestinations(data));

    // Or use static options for demo:
    setProcedures([
      { _id: '1', name: 'Dental Implants' },
      { _id: '2', name: 'LASIK Surgery' },
      { _id: '3', name: 'Cardiac Surgery' },
      { _id: '4', name: 'Joint Replacement' }
    ]);
    setDestinations([
      { _id: 'a', name: 'Thailand' },
      { _id: 'b', name: 'Mexico' },
      { _id: 'c', name: 'Turkey' },
      { _id: 'd', name: 'India' }
    ]);
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(f => ({
      ...f,
      [name]: type === 'checkbox' ? checked : value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('http://localhost:5000/api/calculator/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ error: 'Failed to fetch estimate.' });
    }
    setLoading(false);
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-10">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">Medical Tourism Calculator</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Procedure</label>
          <select
            name="procedureId"
            value={form.procedureId}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Select a procedure</option>
            {procedures.map(proc => (
              <option key={proc._id} value={proc._id}>{proc.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-medium mb-1">Destination</label>
          <select
            name="destinationId"
            value={form.destinationId}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Select a destination</option>
            {destinations.map(dest => (
              <option key={dest._id} value={dest._id}>{dest.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-medium mb-1">Stay Duration (days)</label>
          <input
            type="number"
            name="stayDuration"
            min={1}
            max={90}
            value={form.stayDuration}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Accommodation Type</label>
          <select
            name="accommodationType"
            value={form.accommodationType}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          >
            <option value="budget">Budget</option>
            <option value="midRange">Mid Range</option>
            <option value="luxury">Luxury</option>
          </select>
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="includeFlights"
              checked={form.includeFlights}
              onChange={handleChange}
              className="mr-2"
            />
            Include Flights
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              name="includeInsurance"
              checked={form.includeInsurance}
              onChange={handleChange}
              className="mr-2"
            />
            Include Insurance
          </label>
        </div>
        <div>
          <label className="block font-medium mb-1">Your Country</label>
          <input
            type="text"
            name="fromCountry"
            value={form.fromCountry}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
          disabled={loading}
        >
          {loading ? 'Calculating...' : 'Calculate'}
        </button>
      </form>
      {result && (
        <div className="mt-6 p-4 bg-blue-50 rounded">
          <h2 className="font-bold mb-2 text-blue-800">Estimate Result</h2>
          <pre className="text-sm">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}