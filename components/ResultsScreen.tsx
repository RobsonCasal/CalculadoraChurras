
import React from 'react';
import { CalculationResult } from '../types';

interface Props {
  result: CalculationResult;
  onNext: () => void;
  onBack: () => void;
  onRestart: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

const Card: React.FC<{ title: string; icon: string; children: React.ReactNode }> = ({ title, icon, children }) => (
  <article className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors">
    <div className="flex items-center gap-2 mb-4 border-b border-slate-100 dark:border-slate-800 pb-3">
      <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center text-orange-700 dark:text-orange-400">
        <i className={`fa-solid ${icon} text-lg`} aria-hidden="true"></i>
      </div>
      <h3 className="font-black text-lg text-slate-900 dark:text-slate-50">{title}</h3>
    </div>
    {children}
  </article>
);

const ResultsScreen: React.FC<Props> = ({ result, onNext, onBack, onRestart, isDarkMode, onToggleDarkMode }) => {
  return (
    <main className="space-y-6 pb-40" role="main" aria-labelledby="results-main-title">
      <div className="flex justify-between items-center px-1">
        <h2 id="results-main-title" className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Resultado Final</h2>
        
        <button 
          onClick={onToggleDarkMode}
          className="relative w-12 h-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 shadow-md border-2 border-slate-200 dark:border-slate-700 overflow-hidden active:scale-90 transition-all focus:ring-2 focus:ring-orange-500 outline-none group"
          aria-label={isDarkMode ? "Ativar modo claro" : "Ativar modo escuro"}
        >
          <div className={`absolute transition-all duration-500 ease-in-out transform ${
            isDarkMode 
              ? 'translate-y-0 rotate-0 opacity-100 scale-100' 
              : 'translate-y-8 rotate-90 opacity-0 scale-50'
          }`}>
            <i className="fa-solid fa-sun text-xl text-yellow-400"></i>
          </div>

          <div className={`absolute transition-all duration-500 ease-in-out transform ${
            !isDarkMode 
              ? 'translate-y-0 rotate-0 opacity-100 scale-100' 
              : '-translate-y-8 -rotate-90 opacity-0 scale-50'
          }`}>
            <i className="fa-solid fa-moon text-xl text-indigo-500 dark:text-indigo-400"></i>
          </div>
        </button>
      </div>

      <div className="space-y-4">
        <Card title="Carnes" icon="fa-utensils">
          <div className="text-4xl font-black text-orange-800 dark:text-orange-400 mb-3 tracking-tighter" aria-label={`${result.meats.totalKg} quilos no total`}>
            {result.meats.totalKg} <span className="text-lg font-bold text-slate-600 dark:text-slate-300">kg total</span>
          </div>
          <ul className="space-y-2" aria-label="Detalhamento das carnes">
            {result.meats.details.map(d => (
              <li key={d.name} className="flex justify-between text-sm items-center py-3 px-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-slate-800 dark:text-slate-50 font-bold">{d.name}</span>
                <span className="font-black text-slate-950 dark:text-white bg-white dark:bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-600 shadow-sm">{d.amountKg} kg</span>
              </li>
            ))}
          </ul>
        </Card>

        {result.sides.paoDeAlho > 0 && (
          <Card title="Acompanhamentos" icon="fa-bread-slice">
            <div className="flex justify-between items-center py-4 px-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-slate-800 dark:text-slate-50 font-bold text-lg">Pão de Alho</span>
              <span className="text-2xl font-black text-orange-800 dark:text-orange-400">{result.sides.paoDeAlho} un</span>
            </div>
          </Card>
        )}

        <Card title="Bebidas" icon="fa-wine-bottle">
          <div className="space-y-4">
            {result.drinks.cerveja.liters > 0 && (
              <div className="pb-4 border-b border-slate-200 dark:border-slate-700 last:border-0 last:pb-0">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-black text-slate-900 dark:text-slate-50 text-lg">Cerveja</span>
                  <span className="text-orange-800 dark:text-orange-400 font-black text-2xl">{result.drinks.cerveja.liters.toFixed(1)} L</span>
                </div>
                <div className="grid grid-cols-2 gap-3" aria-label="Formatos sugeridos">
                  <div className="text-xs bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl text-slate-800 dark:text-slate-100 flex items-center gap-2 border border-slate-300 dark:border-slate-600 font-bold">
                    <i className="fa-solid fa-beer-mug-empty text-orange-600 dark:text-orange-400" aria-hidden="true"></i>
                    <span>{result.drinks.cerveja.cans} latas</span>
                  </div>
                  <div className="text-xs bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl text-slate-800 dark:text-slate-100 flex items-center gap-2 border border-slate-300 dark:border-slate-600 font-bold">
                    <i className="fa-solid fa-bottle-half text-orange-600 dark:text-orange-400" aria-hidden="true"></i>
                    <span>{result.drinks.cerveja.bottles} garrafas</span>
                  </div>
                </div>
              </div>
            )}
            
            <ul className="space-y-2 pt-2" aria-label="Outras bebidas">
              {[
                { label: 'Refrigerante', value: result.drinks.refri, icon: 'fa-bottle-pop' },
                { label: 'Suco', value: result.drinks.suco, icon: 'fa-glass-water' },
                { label: 'Água', value: result.drinks.agua, icon: 'fa-droplet' }
              ].map(drink => drink.value > 0 && (
                <li key={drink.label} className="flex justify-between items-center py-3 px-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="font-bold text-slate-800 dark:text-slate-50 flex items-center gap-2">
                     <i className={`fa-solid ${drink.icon} text-orange-700/80 dark:text-orange-400`} aria-hidden="true"></i> {drink.label}
                  </span>
                  <span className="font-black text-slate-950 dark:text-white">{drink.value} L</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg flex flex-col gap-2 max-w-md mx-auto shadow-2xl border-t border-slate-200 dark:border-slate-800 z-50">
        <button 
          onClick={onNext} 
          className="w-full py-4 bg-fire text-white rounded-2xl font-black shadow-xl active:scale-[0.98] transition-all text-lg hover:brightness-110 focus:ring-4 focus:ring-orange-500 outline-none"
        >
          Gerar Lista de Compras
        </button>
        <button 
          onClick={onRestart} 
          className="w-full py-3 text-slate-700 dark:text-slate-300 font-black text-sm uppercase tracking-widest hover:text-orange-800 dark:hover:text-orange-400 transition-colors focus:underline outline-none"
        >
          Refazer Cálculo
        </button>
      </nav>
    </main>
  );
};

export default ResultsScreen;
