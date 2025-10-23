export interface PlantingStep {
  stepNumber: number;
  title: string;
  description: string;
  image?: string;
  videoUrl?: string;
  tips: string[];
  duration?: string;
}

export interface Fruit {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  image: string;
  seasonality: string[];
  growthConditions: {
    temperature: string;
    rainfall: string;
    soilType: string;
    sunlight: string;
  };
  mauritiusRegions: {
    district: string;
    locations: string[];
    suitability: 'Excellent' | 'Good' | 'Fair';
    notes: string;
  }[];
  nutritionalBenefits: string[];
  plantingGuide?: {
    difficulty: 'Easy' | 'Moderate' | 'Challenging';
    timeToHarvest: string;
    steps: PlantingStep[];
  };
}