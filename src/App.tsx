import { useRef, useState, type ChangeEvent } from 'react'
import './App.css'
import logosito from '../public/favicon.svg'

function IconPlus({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14"/><path d="M12 5v14"/>
    </svg>
  )
}

function IconTrash({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
    </svg>
  )
}

function IconDownload({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>
    </svg>
  )
}

function IconImage({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
    </svg>
  )
}

function IconFileText({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>
    </svg>
  )
}

function IconArrowRight({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
    </svg>
  )
}

function IconX({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  )
}

interface Ingredient {
  id: string
  name: string
  quantity: string
  unit: string
}

interface Step {
  id: string
  title: string
  description: string
  image: string | null
}

function App() {
  const [title, setTitle] = useState('')
  const [mainImage, setMainImage] = useState<string | null>(null)
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [steps, setSteps] = useState<Step[]>([])
  const pdfRef = useRef<HTMLDivElement>(null)

  const addIngredient = () => {
    setIngredients(prev => [...prev, { id: Math.random().toString(36).slice(2) + Date.now().toString(36), name: '', quantity: '', unit: '' }])
  }

  const updateIngredient = (id: string, field: keyof Ingredient, value: string) => {
    setIngredients(prev => prev.map(i => i.id === id ? { ...i, [field]: value } : i))
  }

  const removeIngredient = (id: string) => {
    setIngredients(prev => prev.filter(i => i.id !== id))
  }

  const addStep = () => {
    setSteps(prev => [...prev, { id: Math.random().toString(36).slice(2) + Date.now().toString(36), title: '', description: '', image: null }])
  }

  const updateStep = (id: string, field: keyof Step, value: string | null) => {
    setSteps(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s))
  }

  const removeStep = (id: string) => {
    setSteps(prev => prev.filter(s => s.id !== id))
  }

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>, setter: (dataUrl: string | null) => void) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => setter(reader.result as string)
    reader.readAsDataURL(file)
  }

  const handleStepImageUpload = (e: ChangeEvent<HTMLInputElement>, stepId: string) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => updateStep(stepId, 'image', reader.result as string)
    reader.readAsDataURL(file)
  }

  const downloadPDF = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-black text-white font-[Inter,sans-serif]">
      <header className="no-print border-b border-[#111] px-6 py-5 flex items-center gap-3">
        <img src={logosito} alt="Logo Sito" className='h-6' />
        <h1 className="text-xl font-bold tracking-tight">CookPDF Creator</h1>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Panel */}
        <section className="no-print space-y-8">
          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2 text-[#00d4ff] font-semibold text-sm uppercase tracking-wider">
              <IconFileText className="w-4 h-4" />
              <span>Dati ricetta</span>
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Titolo ricetta</label>
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Es. Tiramisù classico"
                className="w-full bg-[#111] border border-[#222] rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-[#00d4ff] transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">Immagine principale</label>
              <div className="flex items-center gap-4">
                {mainImage ? (
                  <div className="relative">
                    <img src={mainImage} alt="Main" className="w-24 h-24 object-cover rounded-xl border border-[#222]" />
                    <button onClick={() => setMainImage(null)} className="absolute -top-2 -right-2 bg-[#111] border border-[#222] rounded-full p-1 hover:text-red-400 transition-colors">
                      <IconX className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center w-24 h-24 bg-[#111] border border-[#222] border-dashed rounded-xl cursor-pointer hover:border-[#00d4ff] transition-colors">
                    <IconImage className="w-6 h-6 text-gray-600" />
                    <input type="file" accept="image/*" className="hidden" onChange={e => handleImageUpload(e, setMainImage)} />
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#00d4ff] font-semibold text-sm uppercase tracking-wider">
                <img src={logosito} alt="Logo Sito" className='h-6' />
                <span>Ingredienti</span>
              </div>
              <button onClick={addIngredient} className="flex items-center gap-1.5 bg-[#00d4ff] text-black px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-[#33ddff] transition-colors">
                <IconPlus className="w-4 h-4" /> Aggiungi
              </button>
            </div>

            <div className="space-y-3">
              {ingredients.map(ing => (
                <div key={ing.id} className="grid grid-cols-[1fr_80px_80px_40px] gap-2 items-center">
                  <input
                    type="text"
                    value={ing.name}
                    onChange={e => updateIngredient(ing.id, 'name', e.target.value)}
                    placeholder="Ingrediente"
                    className="bg-[#111] border border-[#222] rounded-xl px-3 py-2 text-sm text-white placeholder-gray-600 outline-none focus:border-[#00d4ff] transition-colors"
                  />
                  <input
                    type="text"
                    value={ing.quantity}
                    onChange={e => updateIngredient(ing.id, 'quantity', e.target.value)}
                    placeholder="Qty"
                    className="bg-[#111] border border-[#222] rounded-xl px-3 py-2 text-sm text-white placeholder-gray-600 outline-none focus:border-[#00d4ff] transition-colors"
                  />
                  <input
                    type="text"
                    value={ing.unit}
                    onChange={e => updateIngredient(ing.id, 'unit', e.target.value)}
                    placeholder="Unità"
                    className="bg-[#111] border border-[#222] rounded-xl px-3 py-2 text-sm text-white placeholder-gray-600 outline-none focus:border-[#00d4ff] transition-colors"
                  />
                  <button onClick={() => removeIngredient(ing.id)} className="flex justify-center text-gray-500 hover:text-red-400 transition-colors">
                    <IconTrash className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {ingredients.length === 0 && (
                <p className="text-sm text-gray-600 text-center py-4">Nessun ingrediente. Clicca "Aggiungi" per iniziare.</p>
              )}
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#00d4ff] font-semibold text-sm uppercase tracking-wider">
                <IconArrowRight className="w-4 h-4" />
                <span>Fasi di lavorazione</span>
              </div>
              <button onClick={addStep} className="flex items-center gap-1.5 bg-[#00d4ff] text-black px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-[#33ddff] transition-colors">
                <IconPlus className="w-4 h-4" /> Aggiungi
              </button>
            </div>

            <div className="space-y-4">
              {steps.map((step, idx) => (
                <div key={step.id} className="bg-[#111] border border-[#222] rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#00d4ff] uppercase tracking-wider">Fase {idx + 1}</span>
                    <button onClick={() => removeStep(step.id)} className="text-gray-500 hover:text-red-400 transition-colors">
                      <IconTrash className="w-4 h-4" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={step.title}
                    onChange={e => updateStep(step.id, 'title', e.target.value)}
                    placeholder="Titolo fase"
                    className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-3 py-2 text-sm text-white placeholder-gray-600 outline-none focus:border-[#00d4ff] transition-colors"
                  />
                  <textarea
                    value={step.description}
                    onChange={e => updateStep(step.id, 'description', e.target.value)}
                    placeholder="Descrizione della fase..."
                    rows={3}
                    className="w-full bg-[#0a0a0a] border border-[#222] rounded-xl px-3 py-2 text-sm text-white placeholder-gray-600 outline-none focus:border-[#00d4ff] transition-colors resize-none"
                  />
                  <div className="flex items-center gap-3">
                    {step.image ? (
                      <div className="relative">
                        <img src={step.image} alt={`Step ${idx + 1}`} className="w-20 h-20 object-cover rounded-xl border border-[#222]" />
                        <button onClick={() => updateStep(step.id, 'image', null)} className="absolute -top-2 -right-2 bg-[#111] border border-[#222] rounded-full p-1 hover:text-red-400 transition-colors">
                          <IconX className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex items-center justify-center w-20 h-20 bg-[#0a0a0a] border border-[#222] border-dashed rounded-xl cursor-pointer hover:border-[#00d4ff] transition-colors">
                        <IconImage className="w-5 h-5 text-gray-600" />
                        <input type="file" accept="image/*" className="hidden" onChange={e => handleStepImageUpload(e, step.id)} />
                      </label>
                    )}
                  </div>
                </div>
              ))}
              {steps.length === 0 && (
                <p className="text-sm text-gray-600 text-center py-4">Nessuna fase. Clicca "Aggiungi" per iniziare.</p>
              )}
            </div>
          </div>
        </section>

        {/* Preview Panel */}
        <section className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <div className="no-print flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#00d4ff] font-semibold text-sm uppercase tracking-wider">
              <IconFileText className="w-4 h-4" />
              <span>Anteprima PDF</span>
            </div>
            <button
              onClick={downloadPDF}
              className="flex items-center gap-2 bg-[#00d4ff] text-black px-4 py-2 rounded-xl text-sm font-bold hover:bg-[#33ddff] transition-colors"
            >
              <IconDownload className="w-4 h-4" />
              Scarica PDF
            </button>
          </div>

          <div ref={pdfRef} className="bg-white text-black rounded-2xl p-8 space-y-6 shadow-2xl">
            {mainImage && (
              <img src={mainImage} alt="Recipe" className="w-full h-64 object-cover rounded-xl" />
            )}

            <div className="flex justify-center mb-4">
              <img src={logosito} alt="Logo" className="h-10" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">{title || 'Titolo ricetta'}</h2>

            <div>
              <h3 className="text-lg font-bold uppercase tracking-wider text-gray-900 mb-3">Ingredienti</h3>
              {ingredients.length > 0 ? (
                <ul className="space-y-1.5">
                  {ingredients.map(ing => (
                    <li key={ing.id} className="flex items-center gap-2 text-sm text-gray-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-black" />
                      {ing.name} {ing.quantity && `- ${ing.quantity}`} {ing.unit && ing.unit}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-400 italic">Nessun ingrediente inserito.</p>
              )}
            </div>

            <div className="space-y-5">
              <h3 className="text-lg font-bold uppercase tracking-wider text-gray-900">Procedimento</h3>
              {steps.length > 0 ? (
                steps.map((step, idx) => (
                  <div key={step.id} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-black text-white text-xs font-bold flex items-center justify-center">{idx + 1}</span>
                      <h4 className="font-bold text-sm">{step.title || `Fase ${idx + 1}`}</h4>
                    </div>
                    {step.image && (
                      <img src={step.image} alt={step.title || `Step ${idx + 1}`} className="w-full h-48 object-cover rounded-xl" />
                    )}
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{step.description}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-400 italic">Nessuna fase inserita.</p>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
