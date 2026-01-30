
import React, { useState, useMemo, useEffect } from 'react';
import { Screen, SelectionState, ConsumptionProfile, Duration, CalculationResult } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import PeopleScreen from './components/PeopleScreen';
import ProfileScreen from './components/ProfileScreen';
import ItemsScreen from './components/ItemsScreen';
import ResultsScreen from './components/ResultsScreen';
import ShoppingListScreen from './components/ShoppingListScreen';

const INITIAL_STATE: SelectionState = {
  adults: 2,
  children: 0,
  duration: Duration.Medium,
  profile: ConsumptionProfile.Medio,
  selectedItems: {
    meats: { bovina: true, frango: true, linguica: true, suina: false, coracao: false },
    sides: { paoDeAlho: true },
    drinks: { cerveja: true, refri: true, suco: false, agua: true }
  }
};

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>(Screen.Welcome);
  const [state, setState] = useState<SelectionState>(INITIAL_STATE);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  // Efeito para persistir e aplicar o modo escuro
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [isDarkMode]);

  const calculateResults = useMemo((): CalculationResult => {
    const factor = state.profile === ConsumptionProfile.Leve ? 0.8 : state.profile === ConsumptionProfile.Medio ? 1.0 : 1.3;
    const equivalentPeople = state.adults + (state.children * 0.5);
    const safetyMargin = 1.1;

    const bases = {
      bovina: 200,
      frango: 120,
      linguica: 70,
      suina: 80,
      coracao: 50
    };

    const meatDetails: { name: string; amountKg: number }[] = [];
    let sumOfRoundedMeats = 0;

    Object.entries(state.selectedItems.meats).forEach(([key, selected]) => {
      if (selected) {
        const rawGrams = equivalentPeople * (bases[key as keyof typeof bases]) * factor * safetyMargin;
        // Arredondamento para facilitar a compra: passos de 0.5kg
        const roundedKg = Math.ceil(rawGrams / 500) * 0.5;
        sumOfRoundedMeats += roundedKg;
        meatDetails.push({ 
          name: key.charAt(0).toUpperCase() + key.slice(1)
            .replace('linguica', 'Linguiça')
            .replace('suina', 'Suína')
            .replace('coracao', 'Coração'), 
          amountKg: roundedKg 
        });
      }
    });

    const paoDeAlho = state.selectedItems.sides.paoDeAlho 
      ? Math.ceil(((state.adults * 2) + (state.children * 1)) * safetyMargin) 
      : 0;

    const beerBase = state.profile === ConsumptionProfile.Leve ? 0.8 : state.profile === ConsumptionProfile.Medio ? 1.2 : 1.8;
    const beerLiters = state.selectedItems.drinks.cerveja ? (state.adults * beerBase * safetyMargin) : 0;
    
    return {
      meats: {
        totalKg: Number(sumOfRoundedMeats.toFixed(1)),
        details: meatDetails
      },
      sides: { paoDeAlho },
      drinks: {
        cerveja: {
          liters: beerLiters,
          cans: Math.ceil(beerLiters / 0.35),
          bottles: Math.ceil(beerLiters / 0.6)
        },
        refri: state.selectedItems.drinks.refri ? Math.ceil((state.adults + state.children) * 0.6 * safetyMargin) : 0,
        suco: state.selectedItems.drinks.suco ? Math.ceil((state.adults + state.children) * 0.4 * safetyMargin) : 0,
        agua: state.selectedItems.drinks.agua ? Math.ceil((state.adults + state.children) * 0.5 * safetyMargin) : 0
      }
    };
  }, [state]);

  const handleNext = () => setScreen(prev => prev + 1);
  const handleBack = () => setScreen(prev => Math.max(0, prev - 1));
  const restart = () => {
    setState(INITIAL_STATE);
    setScreen(Screen.Welcome);
  };

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const renderScreen = () => {
    switch (screen) {
      case Screen.Welcome: return <WelcomeScreen onStart={handleNext} />;
      case Screen.People: return <PeopleScreen state={state} setState={setState} onNext={handleNext} onBack={handleBack} />;
      case Screen.Profile: return <ProfileScreen state={state} setState={setState} onNext={handleNext} onBack={handleBack} />;
      case Screen.Items: return <ItemsScreen state={state} setState={setState} onCalculate={handleNext} onBack={handleBack} />;
      case Screen.Results: return <ResultsScreen result={calculateResults} onNext={handleNext} onBack={handleBack} onRestart={restart} isDarkMode={isDarkMode} onToggleDarkMode={toggleDarkMode} />;
      case Screen.ShoppingList: return <ShoppingListScreen result={calculateResults} onBack={handleBack} onRestart={restart} />;
      default: return <WelcomeScreen onStart={handleNext} />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300 overflow-x-hidden selection:bg-orange-200 dark:selection:bg-orange-900">
      <header className="p-4 flex justify-between items-center sticky top-0 z-50 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md px-6 border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-fire rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/20">
            <i className="fa-solid fa-fire text-white text-sm"></i>
          </div>
          <span className="font-black dark:text-white tracking-tighter text-lg">ChurrasCalc</span>
        </div>
        <button 
          onClick={toggleDarkMode}
          className="p-2.5 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 active:scale-90 transition-all hover:border-orange-500"
          aria-label="Alternar modo escuro"
        >
          {isDarkMode ? (
            <i className="fa-solid fa-sun text-yellow-500"></i>
          ) : (
            <i className="fa-solid fa-moon text-indigo-600"></i>
          )}
        </button>
      </header>
      <div className="flex-1 p-5 pb-32 dark:text-slate-100 fade-in">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;
