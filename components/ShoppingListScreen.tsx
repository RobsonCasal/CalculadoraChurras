
import React, { useState } from 'react';
import { CalculationResult } from '../types';

interface Props {
  result: CalculationResult;
  onBack: () => void;
  onRestart: () => void;
}

const ShoppingListScreen: React.FC<Props> = ({ result, onBack, onRestart }) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getFullList = () => {
    let list = "🔥 MINHA LISTA DE CHURRASCO 🔥\n\n";
    list += "🥩 CARNES:\n";
    result.meats.details.forEach(m => list += `- ${m.name}: ${m.amountKg} kg\n`);
    if (result.sides.paoDeAlho > 0) {
      list += `\n🧄 ACOMPANHAMENTOS:\n- Pão de Alho: ${result.sides.paoDeAlho} un\n`;
    }
    list += "\n🍺 BEBIDAS:\n";
    if (result.drinks.cerveja.liters > 0) {
      list += `- Cerveja: ${result.drinks.cerveja.liters.toFixed(1)}L (${result.drinks.cerveja.cans} latas / ${result.drinks.cerveja.bottles} garrafas)\n`;
    }
    if (result.drinks.refri > 0) list += `- Refrigerante: ${result.drinks.refri}L\n`;
    if (result.drinks.suco > 0) list += `- Suco: ${result.drinks.suco}L\n`;
    if (result.drinks.agua > 0) list += `- Água: ${result.drinks.agua}L\n`;
    
    list += "\nGerado pela Calculadora Profissional de Churrasco";
    return list;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getFullList());
    alert("Lista copiada com sucesso!");
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(getFullList());
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const renderItem = (id: string, label: string, amount: string | number, unit: string) => (
    <label 
      key={id} 
      className={`flex items-center gap-4 p-4 border-b border-slate-200 dark:border-slate-800 last:border-0 cursor-pointer transition-all focus-within:ring-2 focus-within:ring-orange-500 focus-within:z-10 relative ${checkedItems[id] ? 'bg-slate-50 dark:bg-slate-800/40' : 'hover:bg-orange-50/40 dark:hover:bg-slate-800/60'}`}
    >
      <div className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${checkedItems[id] ? 'bg-emerald-600 border-emerald-600 shadow-sm' : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'}`}>
        {checkedItems[id] && <i className="fa-solid fa-check text-white text-xs" aria-hidden="true"></i>}
      </div>
      <input 
        type="checkbox" 
        className="sr-only" 
        onChange={() => toggleItem(id)} 
        checked={!!checkedItems[id]}
        aria-label={`Marcar ${label} como comprado`}
      />
      <span className={`flex-1 font-bold text-lg transition-all ${checkedItems[id] ? 'line-through text-slate-400 dark:text-slate-600 opacity-60' : 'text-slate-900 dark:text-slate-100'}`}>
        {label}
      </span>
      <span className={`font-black text-lg transition-all ${checkedItems[id] ? 'text-slate-400 dark:text-slate-600' : 'text-orange-800 dark:text-orange-400'}`}>
        {amount} {unit}
      </span>
    </label>
  );

  return (
    <main className="space-y-6 pb-48" role="main" aria-labelledby="shopping-list-title">
      <div className="px-1">
        <h2 id="shopping-list-title" className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-700 flex items-center justify-center text-white shadow-lg" aria-hidden="true">
            <i className="fa-solid fa-cart-shopping"></i>
          </div>
          Lista de Compras
        </h2>
        <p className="text-base text-slate-700 dark:text-slate-300 mt-2 font-bold italic">Toque para marcar o que já pegou.</p>
      </div>
      
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-lg border border-slate-200 dark:border-slate-800 overflow-hidden" role="list">
        <div className="bg-slate-100 dark:bg-slate-950 px-5 py-3 text-xs font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
          Checklist do Churras
        </div>
        {result.meats.details.map(m => renderItem(m.name, m.name, m.amountKg, 'kg'))}
        {result.sides.paoDeAlho > 0 && renderItem('pao', 'Pão de Alho', result.sides.paoDeAlho, 'un')}
        {result.drinks.cerveja.liters > 0 && renderItem('cerveja', 'Cerveja', result.drinks.cerveja.liters.toFixed(1), 'L')}
        {result.drinks.refri > 0 && renderItem('refri', 'Refrigerante', result.drinks.refri, 'L')}
        {result.drinks.suco > 0 && renderItem('suco', 'Suco', result.drinks.suco, 'L')}
        {result.drinks.agua > 0 && renderItem('agua', 'Água', result.drinks.agua, 'L')}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={copyToClipboard} 
          className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 py-4 px-4 rounded-2xl font-black flex items-center justify-center gap-2 active:scale-95 transition-all border-2 border-slate-300 dark:border-slate-700 shadow-md hover:bg-slate-50 dark:hover:bg-slate-800 focus:ring-4 focus:ring-slate-400 outline-none"
          aria-label="Copiar lista para a área de transferência"
        >
          <i className="fa-solid fa-copy text-orange-700 dark:text-orange-400"></i> Copiar
        </button>
        <button 
          onClick={shareWhatsApp} 
          className="bg-[#128C7E] text-white py-4 px-4 rounded-2xl font-black flex items-center justify-center gap-2 shadow-lg shadow-[#128C7E]/20 active:scale-95 transition-all hover:bg-[#075E54] focus:ring-4 focus:ring-emerald-500 outline-none"
          aria-label="Compartilhar lista no WhatsApp"
        >
          <i className="fa-brands fa-whatsapp text-xl"></i> WhatsApp
        </button>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg flex gap-3 max-w-md mx-auto border-t border-slate-200 dark:border-slate-800 shadow-2xl z-50">
        <button onClick={onBack} className="flex-1 py-4 px-6 border-2 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-2xl font-black active:bg-slate-100 dark:active:bg-slate-800 transition-all hover:border-slate-400 focus:ring-4 focus:ring-slate-300 outline-none">
          Voltar
        </button>
        <button onClick={onRestart} className="flex-[1.5] py-4 px-6 bg-fire text-white rounded-2xl font-black shadow-xl active:scale-[0.98] transition-all hover:brightness-110 focus:ring-4 focus:ring-orange-500 outline-none">
          Reiniciar
        </button>
      </nav>
    </main>
  );
};

export default ShoppingListScreen;
