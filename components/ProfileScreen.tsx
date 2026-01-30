
import React from 'react';
import { SelectionState, Duration, ConsumptionProfile } from '../types';

interface Props {
  state: SelectionState;
  setState: React.Dispatch<React.SetStateAction<SelectionState>>;
  onNext: () => void;
  onBack: () => void;
}

const ProfileScreen: React.FC<Props> = ({ state, setState, onNext, onBack }) => {
  const durations = [Duration.Short, Duration.Medium, Duration.Long];
  const profiles = [
    { type: ConsumptionProfile.Leve, label: 'Leve 🍃', desc: 'Comem pouco' },
    { type: ConsumptionProfile.Medio, label: 'Médio 🍖', desc: 'Consumo padrão' },
    { type: ConsumptionProfile.Alto, label: 'Alto 🔥', desc: 'Bons de garfo' },
  ];

  return (
    <section className="space-y-8 pb-24" aria-labelledby="profile-title">
      <h2 id="profile-title" className="sr-only">Perfil do Churrasco</h2>
      
      <div role="radiogroup" aria-labelledby="duration-heading">
        <h3 id="duration-heading" className="text-xl font-black mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
          <i className="fa-solid fa-clock text-orange-600" aria-hidden="true"></i> Duração do churrasco
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {durations.map(d => (
            <button
              key={d}
              role="radio"
              aria-checked={state.duration === d}
              onClick={() => setState(s => ({...s, duration: d}))}
              className={`p-4 rounded-xl text-left border-2 transition-all outline-none focus:ring-2 focus:ring-orange-500 ${
                state.duration === d 
                ? 'border-orange-600 bg-orange-50 dark:bg-orange-950/40 text-orange-800 dark:text-orange-400' 
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-400 hover:border-orange-300'
              }`}
            >
              <div className="font-black text-lg">{d}</div>
            </button>
          ))}
        </div>
      </div>

      <div role="radiogroup" aria-labelledby="consumption-heading">
        <h3 id="consumption-heading" className="text-xl font-black mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
          <i className="fa-solid fa-utensils text-orange-600" aria-hidden="true"></i> Tipo de consumo
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {profiles.map(p => (
            <button
              key={p.type}
              role="radio"
              aria-checked={state.profile === p.type}
              onClick={() => setState(s => ({...s, profile: p.type}))}
              className={`p-4 rounded-xl text-left border-2 transition-all outline-none focus:ring-2 focus:ring-orange-500 ${
                state.profile === p.type 
                ? 'border-orange-600 bg-orange-50 dark:bg-orange-950/40 text-orange-800 dark:text-orange-400' 
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-400 hover:border-orange-300'
              }`}
            >
              <div className="font-black text-lg">{p.label}</div>
              <div className="text-sm font-medium opacity-80">{p.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md flex gap-4 max-w-md mx-auto border-t border-slate-200 dark:border-slate-800 shadow-lg">
        <button onClick={onBack} className="flex-1 py-4 px-6 border-2 border-slate-300 dark:border-slate-700 rounded-xl font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 outline-none focus:ring-2 focus:ring-slate-400">Voltar</button>
        <button onClick={onNext} className="flex-[2] py-4 px-6 bg-fire text-white rounded-xl font-bold shadow-lg hover:brightness-110 outline-none focus:ring-2 focus:ring-orange-500">Próximo</button>
      </nav>
    </section>
  );
};

export default ProfileScreen;
