
export enum Screen {
  Welcome,
  People,
  Profile,
  Items,
  Results,
  ShoppingList
}

export enum ConsumptionProfile {
  Leve = 'Leve',
  Medio = 'Medio',
  Alto = 'Alto'
}

export enum Duration {
  Short = 'Até 3h',
  Medium = '4 a 6h',
  Long = 'Mais de 6h'
}

export interface SelectionState {
  adults: number;
  children: number;
  duration: Duration;
  profile: ConsumptionProfile;
  selectedItems: {
    meats: {
      bovina: boolean;
      frango: boolean;
      linguica: boolean;
      suina: boolean;
      coracao: boolean;
    };
    sides: {
      paoDeAlho: boolean;
    };
    drinks: {
      cerveja: boolean;
      refri: boolean;
      suco: boolean;
      agua: boolean;
    };
  };
}

export interface CalculationResult {
  meats: {
    totalKg: number;
    details: { name: string; amountKg: number }[];
  };
  sides: {
    paoDeAlho: number;
  };
  drinks: {
    cerveja: { liters: number; cans: number; bottles: number };
    refri: number;
    suco: number;
    agua: number;
  };
}
