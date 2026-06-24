import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          React + Vite + Tailwind configurados!!
        </h1>
        <Routes>
          <Route path="/" element={<p className="text-gray-700">Estás en la página de Inicio</p>} />
          <Route path="/perfil" element={<p className="text-gray-700">Estás en el Perfil</p>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;