
import React, { useEffect, useState } from 'react';

interface Props { 
  onStart: () => void;
}

const WelcomeScreen: React.FC<Props> = ({ onStart }) => {
  const [isExlusive, setIsExclusive] = useState(false);

  useEffect(() => {
    // Detecta se é a versão de alunos via URL (ex: seuapp.com/?source=kiwify)
    const params = new URLSearchParams(window.location.search);
    if (params.get('source') === 'kiwify' || params.get('ref') === 'kiwify') {
      setIsExclusive(true);
    }
  }, []);

  const shareApp = async () => {
    const shareUrl = window.location.origin + window.location.pathname;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ChurrasCalcular Profissional',
          text: 'Olha que top essa calculadora de churrasco! Calcula tudo sem desperdício.',
          url: shareUrl,
        });
      } catch (err) {
        console.error('Erro ao compartilhar:', err);
      }
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert('Link do app copiado para a área de transferência!');
    }
  };

  return (
    <main className="flex flex-col items-center justify-center h-full text-center space-y-10 pt-4" role="main">
      <div className="relative">
        {/* Badge de Aluno Kiwify */}
        {isExlusive && (
          <div className="absolute -top-4 -right-4 z-20 bg-amber-400 text-amber-950 text-[10px] font-black px-3 py-1 rounded-full shadow-lg border-2 border-white dark:border-slate-900 animate-bounce">
            VERSÃO EXCLUSIVA 💎
          </div>
        )}
        
        {/* Visual App Icon Wrapper */}
        <div 
          className="w-32 h-32 bg-fire rounded-[2.5rem] flex items-center justify-center shadow-2xl animate-pulse relative z-10"
          aria-hidden="true"
        >
          <i className="fa-solid fa-fire-burner text-white text-6xl"></i>
        </div>
        {/* Decorative Blur Background */}
        <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full scale-150" aria-hidden="true"></div>
      </div>
      
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
          Churras<span className="text-orange-600">Calcular</span> <span className="inline-block animate-bounce">🔥</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg font-medium max-w-[280px] mx-auto">
          A ferramenta definitiva para o seu evento. <span className="font-black text-orange-600">Sem desperdício.</span>
        </p>
      </header>

      <div className="w-full px-4 space-y-4">
        <button 
          onClick={onStart}
          className="group relative w-full bg-fire text-white font-black py-5 px-8 rounded-3xl shadow-[0_20px_50px_rgba(234,88,12,0.3)] active:scale-95 transition-all text-xl focus:ring-4 focus:ring-orange-500/50 outline-none overflow-hidden"
          aria-label="Começar o cálculo do churrasco"
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            Começar Cálculo <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
          </span>
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>

        <button 
          onClick={shareApp}
          className="w-full py-4 px-8 rounded-2xl border-2 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold flex items-center justify-center gap-2 active:bg-slate-100 dark:active:bg-slate-900 transition-all text-sm uppercase tracking-wider"
        >
          <i className="fa-solid fa-share-nodes text-orange-600"></i> Compartilhar App
        </button>
        
        <div className="mt-6 flex flex-col items-center gap-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
              <i className="fa-solid fa-shield-halved"></i> Ferramenta Profissional
            </p>
            {isExlusive && (
               <p className="text-[10px] font-bold text-orange-500/70 uppercase">Licença Ativa: Membro VIP</p>
            )}
        </div>
      </div>
    </main>
  );
};

export default WelcomeScreen;
