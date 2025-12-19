import React, { useState } from 'react';
import { Plus, Trash2, RotateCcw, ChefHat, ReceiptEuro, History, X } from 'lucide-react';

// --- DATI CHANGELOG ---
const changelogData = [
  { version: '1.3', date: 'Oggi', title: 'Fix Motore Grafico', desc: 'Passaggio a Tailwind CDN per massima compatibilità.' },
  { version: '1.2', date: 'Oggi', title: 'UI Moderno', desc: 'Nuovo design "Apple-style" con carte ombreggiate e input puliti.' },
  { version: '1.1', date: 'Oggi', title: 'Smart Units', desc: 'Gestione intelligente di conversioni Kg/g/L/ml e pezzi.' },
  { version: '1.0', date: 'Ieri', title: 'Rilascio Iniziale', desc: 'Calcolatore base food cost.' },
];

// --- Componenti UI ---
const IngredientCard = ({ children, className = "" }) => (
  <div className={`bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-indigo-100 transition-all duration-200 ${className}`}>
    {children}
  </div>
);

const StyledInput = (props) => (
  <input 
    {...props}
    className={`w-full bg-slate-50 border border-slate-200 text-slate-700 font-medium rounded-xl px-4 py-2.5 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all ${props.className || ''}`}
  />
);

const StyledSelect = (props) => (
  <select 
    {...props}
    className={`bg-slate-50 border border-slate-200 text-slate-700 font-bold rounded-xl px-3 py-2.5 pr-8 cursor-pointer focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none appearance-none transition-all ${props.className || ''}`}
  >
    {props.children}
  </select>
);

const Label = ({ children }) => (
  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 ml-1">{children}</label>
);

// --- Componente Modale Changelog ---
const ChangelogModal = ({ onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden flex flex-col max-h-[80vh]">
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <History size={20} className="text-indigo-600"/>
          Novità & Aggiornamenti
        </h3>
        <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded-full transition-colors">
          <X size={20} className="text-slate-500"/>
        </button>
      </div>
      <div className="p-4 overflow-y-auto space-y-4">
        {changelogData.map((log, idx) => (
          <div key={idx} className="relative pl-4 border-l-2 border-slate-100 last:border-0 pb-4">
            <div className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ${idx === 0 ? 'bg-indigo-500 ring-4 ring-indigo-100' : 'bg-slate-300'}`}></div>
            <div className="flex justify-between items-baseline mb-1">
              <span className="font-bold text-slate-800">{log.title}</span>
              <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-500">v{log.version}</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">{log.desc}</p>
          </div>
        ))}
      </div>
      <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
        <button onClick={onClose} className="text-sm font-bold text-indigo-600 hover:text-indigo-700">Chiudi</button>
      </div>
    </div>
  </div>
);

// --- APP PRINCIPALE ---
export default function App() {
  const [dishName, setDishName] = useState('');
  const [showChangelog, setShowChangelog] = useState(false);
  const [rows, setRows] = useState([
    { id: 1, name: '', qty: '', unit: 'g', price: '', priceUnit: 'kg' }
  ]);

  const calculateRowCost = (row) => {
    const qty = parseFloat(row.qty);
    const price = parseFloat(row.price);
    if (!qty || !price) return 0;

    let quantityInBase = qty;
    let pricePerBase = price;

    if (row.unit === 'kg' || row.unit === 'l') quantityInBase = qty * 1000;
    if (row.unit === 'pz') quantityInBase = qty;

    if (row.priceUnit === 'kg' || row.priceUnit === 'l') pricePerBase = price / 1000;
    if (row.priceUnit === 'pz') pricePerBase = price;

    return quantityInBase * pricePerBase;
  };

  const totalCost = rows.reduce((acc, row) => acc + calculateRowCost(row), 0);

  const addRow = () => setRows([...rows, { id: Date.now(), name: '', qty: '', unit: 'g', price: '', priceUnit: 'kg' }]);
  
  const removeRow = (id) => {
    if (rows.length === 1) {
       setRows([{ id: Date.now(), name: '', qty: '', unit: 'g', price: '', priceUnit: 'kg' }]);
    } else {
       setRows(rows.filter(r => r.id !== id));
    }
  };
  
  const updateRow = (id, field, value) => setRows(rows.map(r => r.id === id ? { ...r, [field]: value } : r));
  
  const resetAll = () => {
    if(confirm("Vuoi cancellare tutto?")) {
        setDishName(''); 
        setRows([{ id: Date.now(), name: '', qty: '', unit: 'g', price: '', priceUnit: 'kg' }]);
    }
  };
  
  const formatMoney = (val) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(val);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-600 pb-40 selection:bg-indigo-100 selection:text-indigo-700">
      
      {showChangelog && <ChangelogModal onClose={() => setShowChangelog(false)} />}

      {/* HEADER */}
      <div className="bg-white sticky top-0 z-20 px-4 py-4 shadow-sm border-b border-slate-100 backdrop-blur-xl bg-white/90">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4">
          
          {/* Logo & Changelog */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between">
            <div className="flex items-center gap-2">
                <div className="bg-gradient-to-br from-indigo-600 to-violet-600 text-white p-2 rounded-xl shadow-lg shadow-indigo-200">
                    <ChefHat size={24} />
                </div>
                <h1 className="text-xl font-bold text-slate-800 tracking-tight">Kitchen<span className="text-indigo-600">Flow</span></h1>
            </div>
            <button 
                onClick={() => setShowChangelog(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full text-xs font-bold transition-all"
            >
                <History size={14} />
                <span className="hidden sm:inline">v1.3</span>
            </button>
          </div>

          {/* Input Piatto */}
          <div className="flex-1 w-full relative group">
             <input 
                type="text" 
                placeholder="Nome del Piatto..." 
                className="w-full text-lg md:text-xl font-bold text-slate-800 placeholder-slate-300 outline-none bg-transparent py-1 border-b-2 border-transparent focus:border-indigo-500 transition-all text-center md:text-left"
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
              />
          </div>

          <button onClick={resetAll} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all" title="Ricomincia">
            <RotateCcw size={20} />
          </button>
        </div>
      </div>

      {/* CONTENUTO */}
      <div className="max-w-4xl mx-auto p-4 mt-6 space-y-5">
        
        {rows.map((row) => {
           const rowCost = calculateRowCost(row);
           
           return (
            <IngredientCard key={row.id} className="relative group">
              <div className="flex flex-col md:flex-row gap-4 items-start">
                
                {/* Nome */}
                <div className="flex-1 w-full md:w-auto">
                  <Label>Ingrediente</Label>
                  <StyledInput 
                    type="text" 
                    placeholder="Es. Pasta, Uova..."
                    value={row.name}
                    onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                    className="font-semibold text-lg"
                  />
                </div>

                {/* Quantità */}
                <div className="w-full md:w-48">
                  <Label>Ne uso...</Label>
                  <div className="flex gap-2">
                    <StyledInput 
                        type="number" placeholder="0"
                        value={row.qty} onChange={(e) => updateRow(row.id, 'qty', e.target.value)}
                        className="font-mono text-right tracking-tight"
                    />
                    <StyledSelect value={row.unit} onChange={(e) => updateRow(row.id, 'unit', e.target.value)}>
                        <option value="g">g</option><option value="kg">Kg</option>
                        <option value="ml">ml</option><option value="l">Lt</option>
                        <option value="pz">pz</option>
                    </StyledSelect>
                  </div>
                </div>

                {/* Prezzo */}
                <div className="w-full md:w-56 relative">
                  <Label>Lo pago...</Label>
                  <div className="flex gap-2 relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium">€</span>
                    <StyledInput 
                        type="number" placeholder="0.00"
                        value={row.price} onChange={(e) => updateRow(row.id, 'price', e.target.value)}
                        className="font-mono pl-8 text-right tracking-tight"
                    />
                    <div className="flex items-center bg-slate-100 border border-slate-200 rounded-xl px-3 text-slate-500 font-medium">
                      <span className="mr-1 text-sm">/</span>
                      <StyledSelect 
                        value={row.priceUnit} 
                        onChange={(e) => updateRow(row.id, 'priceUnit', e.target.value)}
                        className="border-0 bg-transparent pl-0 pr-6 focus:ring-0"
                      >
                          <option value="kg">Kg</option><option value="g">g</option>
                          <option value="l">Lt</option><option value="ml">ml</option>
                          <option value="pz">pz</option>
                      </StyledSelect>
                    </div>
                  </div>
                </div>

                {/* Tasto Elimina */}
                <div className="absolute top-2 right-2 md:relative md:top-auto md:right-auto md:self-center">
                    <button onClick={() => removeRow(row.id)} className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-all">
                        <Trash2 size={18} />
                    </button>
                </div>

              </div>

              {/* Subtotale Riga */}
              {(row.qty && row.price) && (
                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end items-center gap-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Costo:</span>
                  <span className="text-lg font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{formatMoney(rowCost)}</span>
                </div>
              )}
            </IngredientCard>
           );
        })}

        {/* Tasto Aggiungi */}
        <button 
          onClick={addRow}
          className="w-full py-4 rounded-2xl border-2 border-dashed border-indigo-200 text-indigo-500 font-bold hover:bg-indigo-50 hover:border-indigo-300 transition-all flex items-center justify-center gap-2"
        >
          <Plus size={24} /> Aggiungi Ingrediente
        </button>
      </div>

      {/* FOOTER TOTALE */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-200 shadow-lg p-4 z-30">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl border border-slate-100 w-full sm:w-auto shadow-sm">
              <div className="bg-emerald-100 text-emerald-600 p-2 rounded-xl">
                <ReceiptEuro size={28} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-0.5">Totale Food Cost</p>
                <div className="text-3xl font-black text-slate-900 tracking-tight">{formatMoney(totalCost)}</div>
              </div>
            </div>
            
            {totalCost > 0 && (
                <div className="text-right pr-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Prezzo Consigliato (×3)</p>
                    <div className="text-3xl font-bold text-emerald-500">{formatMoney(totalCost * 3)}</div>
                </div>
            )}
        </div>
      </div>

    </div>
  );
}