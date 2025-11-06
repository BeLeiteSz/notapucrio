import { useState } from 'react'

const WEIGHTS = {
  1: {
    portugues: 1.0,
    ingles: 0.5,
    humanas: 1.0,
    natureza: 2.5,
    matematica: 3.0,
    redacao: 2.0
  },
  2: {
    portugues: 2.5,
    ingles: 1.0,
    humanas: 2.0,
    natureza: 1.0,
    matematica: 3.0,
    redacao: 2.0
  },
  3: {
    portugues: 2.5,
    ingles: 0.5,
    humanas: 1.5,
    natureza: 2.5,
    matematica: 2.5,
    redacao: 2.5
  },
  4: {
    portugues: 2.0,
    ingles: 0.5,
    humanas: 1.0,
    natureza: 1.0,
    biologia: 2.5,
    matematica: 1.0,
    redacao: 2.0
  }
}

export default function Home() {
  const [grupo, setGrupo] = useState(1)
  const initial = { portugues: '', ingles: '', humanas: '', natureza: '', matematica: '', redacao: '', biologia: '' }
  const [notas, setNotas] = useState(initial)
  const [notaFinal, setNotaFinal] = useState(null)
  const [dark, setDark] = useState(false)

  const handleChange = (k, v) => setNotas(prev => ({...prev, [k]: v}))

  const calcular = () => {
    const n = Object.fromEntries(Object.entries(notas).map(([k,v])=>[k, Number(v) || 0]))
    const w = WEIGHTS[grupo]
    let soma = 0
    // sum according to group weights; leave space for manual adjustment if needed
    if (grupo === 4) {
      soma += (n.portugues || 0) * (w.portugues || 0)
      soma += (n.ingles || 0) * (w.ingles || 0)
      soma += (n.humanas || 0) * (w.humanas || 0)
      soma += (n.natureza || 0) * (w.natureza || 0)
      soma += (n.biologia || 0) * (w.biologia || 0)
      soma += (n.matematica || 0) * (w.matematica || 0)
      soma += (n.redacao || 0) * (w.redacao || 0)
    } else {
      soma += (n.portugues || 0) * (w.portugues || 0)
      soma += (n.ingles || 0) * (w.ingles || 0)
      soma += (n.humanas || 0) * (w.humanas || 0)
      soma += (n.natureza || 0) * (w.natureza || 0)
      soma += (n.matematica || 0) * (w.matematica || 0)
      soma += (n.redacao || 0) * (w.redacao || 0)
    }

    // === ESPAÇO PARA ADICIONAR NORMALIZAÇÃO/ESCALONAMENTO ===
    // Se desejar normalizar a nota para escala de 0 a 100,
    // calcule aqui o peso máximo possível (soma dos pesos * nota máxima por prova)
    // e converta: nota_normalizada = soma / peso_maximo * 100
    //
    // Por enquanto, retornamos a soma direta (com duas casas).
    // Você pode ajustar abaixo:
    const notaExibida = Number(soma.toFixed(2))
    setNotaFinal(notaExibida)
  }

  const limpar = () => {
    setNotas(initial)
    setNotaFinal(null)
  }

  return (
    <div className={dark ? 'page dark' : 'page'}>
      <div className='container'>
        <header className='header'>
          <h1>Calculadora Vestibular PUC-Rio</h1>
          <div>
<button
  onClick={() => {
    setDark(!dark);
    // atualiza a classe no html para que estilos dark/light funcionem
    if (!dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }}
  aria-pressed={dark}
  aria-label={dark ? "Modo escuro" : "Modo claro"}
  className="theme-circle-btn"
>
  {dark ? (
    /* Sol contornado branco (quando está dark) */
    <svg viewBox="0 0 24 24" className="theme-icon" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  ) : (
    /* Lua contornada preta (quando está light) */
    <svg viewBox="0 0 24 24" className="theme-icon" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )}
</button>

          </div>
        </header>

        <main className='card'>
          <div className='row'>
            <label>Selecione o Grupo:
              <select value={grupo} onChange={e=>setGrupo(Number(e.target.value))}>
                <option value={1}>Grupo 1</option>
                <option value={2}>Grupo 2</option>
                <option value={3}>Grupo 3</option>
                <option value={4}>Grupo 4</option>
              </select>
            </label>
          </div>

          <div className='grid'>
            <div className='field'>
              <label>Português</label>
              <input type='number' value={notas.portugues} onChange={e=>handleChange('portugues', e.target.value)} />
            </div>
            <div className='field'>
              <label>Inglês</label>
              <input type='number' value={notas.ingles} onChange={e=>handleChange('ingles', e.target.value)} />
            </div>
            <div className='field'>
              <label>Ciências Humanas</label>
              <input type='number' value={notas.humanas} onChange={e=>handleChange('humanas', e.target.value)} />
            </div>
            <div className='field'>
              <label>Ciências da Natureza</label>
              <input type='number' value={notas.natureza} onChange={e=>handleChange('natureza', e.target.value)} />
            </div>
            {grupo === 4 && (
              <div className='field'>
                <label>Biologia</label>
                <input type='number' value={notas.biologia} onChange={e=>handleChange('biologia', e.target.value)} />
              </div>
            )}
            <div className='field'>
              <label>Matemática</label>
              <input type='number' value={notas.matematica} onChange={e=>handleChange('matematica', e.target.value)} />
            </div>
            <div className='field'>
              <label>Redação</label>
              <input type='number' value={notas.redacao} onChange={e=>handleChange('redacao', e.target.value)} />
            </div>
          </div>

          <div className='actions'>
            <button onClick={calcular}>Calcular Nota Final</button>
            <button onClick={limpar} className='ghost'>Limpar</button>
          </div>

          {notaFinal !== null && (
            <div className='result'>
              <strong>Nota Final:</strong> <span className='big'>{notaFinal} / 100</span>
            </div>
          )}

          <footer className='foot'>
            <small>Pesos aplicados conforme tabela da do Manual do Candidato PUC-Rio 2026</small>
          </footer>
        </main>
      </div>

      <style jsx global>{`
        :root{
          --bg:#f3f4f6;
          --card:#ffffff;
          --text:#111827;
          --muted:#6b7280;
          --accent:#2563eb;
        }
        .dark {
          --bg:#0b1220;
          --card:#071029;
          --text:#f9fafb;
          --muted:#9ca3af;
          --accent:#60a5fa;
        }
        *{box-sizing:border-box}
        body,html,#__next{height:100%;margin:0;font-family:Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial}
        .page{min-height:100%;background:var(--bg);color:var(--text);padding:24px;display:flex;align-items:center;justify-content:center}
        .container{width:100%;max-width:920px}
        .header{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}
        h1{margin:0;font-size:22px}
        .card{background:var(--card);padding:18px;border-radius:12px;box-shadow:0 6px 18px rgba(2,6,23,0.08)}
        .row{margin-bottom:12px}
        select,input{width:100%;padding:8px;border-radius:8px;border:1px solid #ddd;margin-top:6px}
        .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
        .field label{display:block;font-size:13px;color:var(--muted)}
        .actions{display:flex;gap:8px;margin-top:14px}
        button{background:var(--accent);color:white;border:none;padding:10px 12px;border-radius:8px;cursor:pointer}
        .ghost{background:transparent;color:var(--accent);border:1px solid rgba(0,0,0,0.06)}
        .result{margin-top:16px;padding:12px;background:rgba(0,0,0,0.03);border-radius:8px;display:flex;align-items:center;gap:10px}
        .big{font-size:20px;color:var(--text)}
        .foot{margin-top:10px;color:var(--muted)}
        /* switch */
        .switch{position:relative;display:inline-block;width:48px;height:28px}
        .switch input{opacity:0;width:0;height:0}
        .slider{position:absolute;cursor:pointer;top:3px;left:3px;right:3px;bottom:3px;background:#ccc;border-radius:14px}
        .slider:before{content:'';position:absolute;height:20px;width:20px;left:4px;top:3px;background:white;border-radius:50%;transition:0.2s}
        input:checked + .slider{background:var(--accent)}
        input:checked + .slider:before{transform:translateX(20px)}
      `}</style>
    </div>
  )
}
