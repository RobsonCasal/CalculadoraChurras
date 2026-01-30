
import React from 'react';
import { SelectionState } from '../types';

interface Props {
  state: SelectionState;
  setState: React.Dispatch<React.SetStateAction<SelectionState>>;
  onNext: () => void;
  onBack: () => void;
}

const Counter: React.FC<{ label: string; value: number; onChange: (v: number) => void; icon: string }> = ({ label, value, onChange, icon }) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between group focus-within:border-orange-500 transition-colors">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-950 flex items-center justify-center text-orange-700 dark:text-orange-500">
        <i className={`fa-solid ${icon}`} aria-hidden="true"></i>
      </div>
      <span className="font-bold text-lg text-slate-800 dark:text-slate-200">{label}</span>
    </div>
    <div className="flex items-center gap-4" role="group" aria-label={`Selecionar quantidade de ${label.toLowerCase()}`}>
      <button 
        onClick={() => onChange(Math.max(0, value - 1))}
        className="w-12 h-12 rounded-full border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center active:bg-slate-100 dark:active:bg-slate-800 dark:text-slate-300 focus:ring-2 focus:ring-orange-500 outline-none hover:border-orange-500"
        aria-label={`Remover um ${label.toLowerCase()}`}
      >
        <i className="fa-solid fa-minus"></i>
      </button>
      <span 
        className="w-8 text-center font-black text-2xl text-slate-900 dark:text-white"
        aria-live="polite"
      >
        {value}
      </span>
      <button 
        onClick={() => onChange(value + 1)}
        className="w-12 h-12 rounded-full border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center active:bg-slate-100 dark:active:bg-slate-800 dark:text-slate-300 focus:ring-2 focus:ring-orange-500 outline-none hover:border-orange-500"
        aria-label={`Adicionar um ${label.toLowerCase()}`}
      >
        <i className="fa-solid fa-plus"></i>
      </button>
    </div>
  </div>
);

const PeopleScreen: React.FC<Props> = ({ state, setState, onNext, onBack }) => {
  return (
    <section className="space-y-6" aria-labelledby="people-title">
      <h2 id="people-title" className="text-2xl font-black text-slate-900 dark:text-white">Quantas pessoas?</h2>
      <div className="space-y-4">
        <Counter 
          label="Adultos" 
          icon="fa-user" 
          value={state.adults} 
          onChange={(v) => setState(s => ({...s, adults: v}))} 
        />
        <Counter 
          label="Crianças" 
          icon="fa-child" 
          value={state.children} 
          onChange={(v) => setState(s => ({...s, children: v}))} 
        />
      </div>
      
      <nav className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md flex gap-4 max-w-md mx-auto border-t border-slate-200 dark:border-slate-800 shadow-lg">
        <button onClick={onBack} className="flex-1 py-4 px-6 border-2 border-slate-300 dark:border-slate-700 rounded-xl font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 outline-none focus:ring-2 focus:ring-slate-400">Voltar</button>
        <button onClick={onNext} className="flex-[2] py-4 px-6 bg-fire text-white rounded-xl font-bold shadow-lg hover:brightness-110 outline-none focus:ring-2 focus:ring-orange-500">Próximo</button>
      </nav>
    </section>
  );
};

export default PeopleScreen;
