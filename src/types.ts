export type Goal = 'muscle-gain' | 'fat-loss' | 'maintenance';
export type DietPreference = 'vegetarian' | 'eggetarian' | 'non-vegetarian';

export interface UserProfile {
  height: string;
  weight: string;
  goal: Goal;
  diet: DietPreference;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  time: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
}

export type Screen = 'onboarding-1' | 'onboarding-2' | 'home' | 'diet' | 'chat' | 'scan' | 'progress';
