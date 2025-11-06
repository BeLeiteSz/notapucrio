import { useState } from 'react';

export default function CalculadoraVestibularPUC() {
  const [grupo, setGrupo] = useState(1);
  const [notas, setNotas] = useState({
    portugues: '',
    ingles: '',
    humanas: '',
    natureza: '',
    matematica: '',
    redacao: '',
    biologia: '', // usado apenas no grupo 4
  });
  const [notaFinal, setNotaFinal] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const handleChange = (campo, valor) => {
    setNotas({ ...notas, [campo]: valor });
  };

  const calcularNota = () => {
    const n = {
      portugues: parseFloat(notas.portugues) || 0,
      ingles: parseFloat(notas.ingles) || 0,
      humanas: parseFloat(notas.humanas) || 0,
      natureza: parseFloat(notas.natureza) || 0,
      matematica: parseFloat(notas.matematica) || 0,
      redacao: parseFloat(notas.redacao) || 0,
      biologia: parseFloat(notas.biologia) || 0,
    };

    let soma = 0;

    // Aqui você poderá ajustar os pesos conforme a tabela
    if (grupo === 1) {
      soma =
        n.portugues * 1.0 +
        n.ingles * 0.5 +
        n.humanas * 1.0 +
        n.natureza * 2.5 +
        n.matematica * 3.0 +
        n.redacao * 2.0;
    } else if (grupo === 2) {
      soma =
        n.portugues * 2.5 +
        n.ingles * 0.5 +
        n.humanas * 2.5 +
        n.natureza * 1.0 +
        n.matematica * 1.0 +
        n.redacao * 2.5;
    } else if (grupo === 3) {
      soma =
        n.portugues * 2.5 +
        n.ingles * 0.5 +
        n.humanas * 1.5 +
        n.natureza * 1.0 +
        n.matematica * 2.5 +
        n.redacao * 2.0;
    } else if (grupo === 4) {
      soma =
        n.portugues * 2.0 +
        n.ingles * 0.5 +
        n.humanas * 1.0 +
        n.natureza * 1.0 +
        n.biologia * 2.5 +
        n.matematica * 1.0 +
        n.redacao * 2.0;
    }

    // Nota final máxima 100 (ajuste conforme necessário)
    setNotaFinal(soma.toFixed(2));
  };

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-black'} min-h-screen flex flex-col items-center justify-center p-4`}>
      <div className="flex justify-between w-full max-w-md mb-4">
        <h1 className="text-2xl font-bold">Calculadora Vestibular PUC-Rio</h1>
        <button
  onClick={toggleTheme}
  className="absolute top-4 right-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 transition-all hover:scale-105"
  aria-label="Alternar modo claro/escuro"
>
  {theme === "light" ? (
    <span role="img" aria-label="Lua" className="text-xl">🌙</span>
  ) : (
    <span role="img" aria-label="Sol" className="text-xl">🌞</span>
  )}
</button>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 w-full max-w-md">
        <label className="block mb-4">
          <span className="font-semibold">Selecione o Grupo:</span>
          <select
            value={grupo}
            onChange={(e) => setGrupo(Number(e.target.value))}
            className="mt-2 w-full p-2 border rounded"
          >
            {[1, 2, 3, 4].map((g) => (
              <option key={g} value={g}>Grupo {g}</option>
            ))}
          </select>
        </label>

        {['portugues', 'ingles', 'humanas', 'natureza', 'matematica', ...(grupo === 4 ? ['biologia'] : []), 'redacao'].map((campo) => (
          <label key={campo} className="block mb-3 capitalize">
            {campo.replace('_', ' ')}:
            <input
              type="number"
              value={notas[campo]}
              onChange={(e) => handleChange(campo, e.target.value)}
              placeholder="Nota"
              className="mt-1 w-full p-2 border rounded"
            />
          </label>
        ))}

        <button
          onClick={calcularNota}
          className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700"
        >
          Calcular Nota Final
        </button>

        {notaFinal !== null && (
          <div className="mt-4 text-center text-lg font-bold">
            Nota Final: {notaFinal} / 100
          </div>
        )}
      </div>
    </div>
  );
}
