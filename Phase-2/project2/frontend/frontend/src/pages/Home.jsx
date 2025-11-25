// src/pages/Home.jsx
import React, { useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState("Welcome to BrainDumpAI!");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{message}</h1>
      <p className="mt-2 text-gray-600">Easily dump and retrieve your thoughts with AI assistance.</p>
    </div>
  );
}
