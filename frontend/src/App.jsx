import { useState } from 'react';

export default function App(){
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);

  async function analyze(){
    const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api/projects/demo/reviews/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    const json = await res.json();
    setResult(json);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow p-6 rounded">
        <h1 className="text-2xl font-semibold mb-4">ReviewSense — Demo</h1>
        <textarea className="w-full p-3 border rounded h-32 text-black" placeholder="Pega aquí una reseña..." value={text} onChange={e=>setText(e.target.value)} />
        <div className="mt-3 flex gap-2">
          <button onClick={analyze} className="px-4 py-2 bg-blue-600 text-white rounded">Analizar</button>
          <button onClick={()=>{setText(''); setResult(null);}} className="px-4 py-2 border rounded">Limpiar</button>
        </div>

        {result && (
          <div className="mt-4 p-3 bg-gray-100 rounded">
            <div><strong>Sentiment:</strong> {result.sentiment_label}</div>
            <div><strong>Score:</strong> {result.sentiment_score}</div>
            <div className="mt-2"><strong>Texto:</strong> {result.text}</div>
          </div>
        )}
      </div>
    </div>
  );
}
