
import React from 'react';
import { SelectionState } from '../types';

interface Props {
  state: SelectionState;
  setState: React.Dispatch<React.SetStateAction<SelectionState>>;
  onCalculate: () => void;
  onBack: () => void;
}

const CheckboxItem: React.FC<{ label: string; checked: boolean; onChange: (v: boolean) => void }> = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl cursor-pointer select-none active:scale-[0.98] transition-all border border-slate-200 dark:border-slate-800 shadow-sm focus-within:ring-2 focus-within:ring-orange-500 group">
    <div className={`w-7 h-7 rounded-lg flex items-center justify-center border-2 transition-colors ${checked ? 'bg-orange-600 border-orange-600 text-white shadow-sm' : 'border-slate-300 dark:border-slate-700'}`}>
      {checked && <i className="fa-solid fa-check text-sm" aria-hidden="true"></i>}
    </div>
    <span className={`font-bold flex-1 transition-colors ${checked ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>{label}</span>
    <input 
      type="checkbox" 
      className="sr-only" 
      checked={checked} 
      onChange={(e) => onChange(e.target.checked)} 
      aria-label={`Incluir ${label.toLowerCase()} no cálculo`}
    />
  </label>
);

const ItemsScreen: React.FC<Props> = ({ state, setState, onCalculate, onBack }) => {
  const updateMeats = (key: keyof SelectionState['selectedItems']['meats'], val: boolean) => {
    setState(s => ({ ...s, selectedItems: { ...s.selectedItems, meats: { ...s.selectedItems.meats, [key]: val } } }));
  };
  const updateSides = (key: keyof SelectionState['selectedItems']['sides'], val: boolean) => {
    setState(s => ({ ...s, selectedItems: { ...s.selectedItems, sides: { ...s.selectedItems.sides, [key]: val } } }));
  };
  const updateDrinks = (key: keyof SelectionState['selectedItems']['drinks'], val: boolean) => {
    setState(s => ({ ...s, selectedItems: { ...s.selectedItems, drinks: { ...s.selectedItems.drinks, [key]: val } } }));
  };

  return (
    <section className="space-y-8 pb-32" aria-labelledby="items-title">
      <h2 id="items-title" className="text-2xl font-black text-slate-900 dark:text-white">O que vai ter no churrasco?</h2>
      
      <fieldset className="space-y-4">
        <legend className="text-lg font-black mb-3 text-orange-700 dark:text-orange-500 uppercase tracking-wide">🥩 Carnes</legend>
        <div className="grid grid-cols-1 gap-2">
          <CheckboxItem label="Carne Bovina" checked={state.selectedItems.meats.bovina} onChange={(v) => updateMeats('bovina', v)} />
          <CheckboxItem label="Frango" checked={state.selectedItems.meats.frango} onChange={(v) => updateMeats('frango', v)} />
          <CheckboxItem label="Linguiça" checked={state.selectedItems.meats.linguica} onChange={(v) => updateMeats('linguica', v)} />
          <CheckboxItem label="Carne Suína" checked={state.selectedItems.meats.suina} onChange={(v) => updateMeats('suina', v)} />
          <CheckboxItem label="Coração de Frango" checked={state.selectedItems.meats.coracao} onChange={(v) => updateMeats('coracao', v)} />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-lg font-black mb-3 text-orange-700 dark:text-orange-500 uppercase tracking-wide">🧄 Acompanhamentos</legend>
        <CheckboxItem label="Pão de Alho" checked={state.selectedItems.sides.paoDeAlho} onChange={(v) => updateSides('paoDeAlho', v)} />
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-lg font-black mb-3 text-orange-700 dark:text-orange-500 uppercase tracking-wide">🍺 Bebidas</legend>
        <div className="grid grid-cols-1 gap-2">
          <CheckboxItem label="Cerveja" checked={state.selectedItems.drinks.cerveja} onChange={(v) => updateDrinks('cerveja', v)} />
          <CheckboxItem label="Refrigerante" checked={state.selectedItems.drinks.refri} onChange={(v) => updateDrinks('refri', v)} />
          <CheckboxItem label="Suco" checked={state.selectedItems.drinks.suco} onChange={(v) => updateDrinks('suco', v)} />
          <CheckboxItem label="Água" checked={state.selectedItems.drinks.agua} onChange={(v) => updateDrinks('agua', v)} />
        </div>
      </fieldset>

      <nav className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md flex gap-4 max-w-md mx-auto border-t border-slate-200 dark:border-slate-800 shadow-lg">
        <button onClick={onBack} className="flex-1 py-4 px-6 border-2 border-slate-300 dark:border-slate-700 rounded-xl font-bold text-slate-700 dark:text-slate-300 outline-none focus:ring-2 focus:ring-slate-400">Voltar</button>
        <button onClick={onCalculate} className="flex-[2] py-4 px-6 bg-fire text-white rounded-xl font-bold shadow-lg text-lg outline-none focus:ring-2 focus:ring-orange-500">Calcular</button>
      </nav>
    </section>
  );
};

export default ItemsScreen;
