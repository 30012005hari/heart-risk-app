import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const App = () => {
  const [form, setForm] = useState({ age: '', bp: '', lifestyle: '', symptoms: '' });
  const [risk, setRisk] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState<'form' | 'result'>('form');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await axios.post('http://127.0.0.1:5000/predict', form);
      setRisk(res.data.risk);
      setPage('result');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <motion.div
        className="w-full max-w-xl p-6 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {page === 'form' ? (
          <div>
            <h2 className="text-3xl font-bold mb-6 text-white">Heart Risk Prediction</h2>
            <input className="w-full p-2 rounded mb-4" name="age" placeholder="Age" onChange={handleChange} />
            <input className="w-full p-2 rounded mb-4" name="bp" placeholder="Blood Pressure" onChange={handleChange} />
            <input className="w-full p-2 rounded mb-4" name="lifestyle" placeholder="Lifestyle" onChange={handleChange} />
            <input className="w-full p-2 rounded mb-4" name="symptoms" placeholder="Symptoms" onChange={handleChange} />
            <button onClick={handleSubmit} className="bg-purple-600 w-full p-2 rounded text-white hover:bg-purple-700">
              {loading ? 'Predicting...' : 'Predict Risk'}
            </button>
          </div>
        ) : (
          <div className="text-white">
            <h2 className="text-3xl font-bold mb-4">Prediction Result</h2>
            <p className="text-xl mb-6">Your estimated heart risk: <strong>{risk}%</strong></p>
            <button className="bg-gray-800 px-4 py-2 rounded" onClick={() => setPage('form')}>Check Again</button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default App;
