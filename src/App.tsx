/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Screen, Goal, DietPreference, Meal } from './types';
import Layout from './components/Layout';
import OnboardingStep1 from './components/OnboardingStep1';
import OnboardingStep2 from './components/OnboardingStep2';
import Home from './components/Home';
import Diet from './components/Diet';
import ChatScreen from './components/ChatScreen';
import Scan from './components/Scan';
import Progress from './components/Progress';
import MealModal from './components/MealModal';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [screen, setScreen] = useState<Screen>('onboarding-1');
  const [height, setHeight] = useState('175');
  const [weight, setWeight] = useState('70');
  const [goal, setGoal] = useState<Goal>('fat-loss');
  const [diet, setDiet] = useState<DietPreference>('eggetarian');
  const [meals, setMeals] = useState<Meal[]>([
    { id: '1', name: 'Oatmeal with Blueberries', calories: 350, protein: 12, carbs: 55, fats: 8, time: '08:30 AM', type: 'Breakfast' },
    { id: '2', name: 'Grilled Chicken Salad', calories: 420, protein: 35, carbs: 15, fats: 22, time: '01:15 PM', type: 'Lunch' }
  ]);
  const [isMealModalOpen, setIsMealModalOpen] = useState(false);

  const handleAddMeal = (meal: Meal) => {
    setMeals(prev => [meal, ...prev]);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'onboarding-1':
        return (
          <OnboardingStep1 
            height={height} setHeight={setHeight}
            weight={weight} setWeight={setWeight}
            goal={goal} setGoal={setGoal}
            onNext={() => setScreen('onboarding-2')}
          />
        );
      case 'onboarding-2':
        return (
          <OnboardingStep2 
            diet={diet} setDiet={setDiet}
            onNext={() => setScreen('home')}
            onBack={() => setScreen('onboarding-1')}
          />
        );
      case 'home':
        return <Home meals={meals} onAddMeal={() => setIsMealModalOpen(true)} />;
      case 'diet':
        return <Diet meals={meals} onAddMeal={() => setIsMealModalOpen(true)} />;
      case 'chat':
        return <ChatScreen />;
      case 'scan':
        return <Scan />;
      case 'progress':
        return <Progress meals={meals} />;
      default:
        return <Home meals={meals} onAddMeal={() => setIsMealModalOpen(true)} />;
    }
  };

  const showNav = !screen.startsWith('onboarding');

  return (
    <Layout currentScreen={screen} setScreen={setScreen} showNav={showNav}>
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      <MealModal 
        isOpen={isMealModalOpen} 
        onClose={() => setIsMealModalOpen(false)} 
        onAdd={handleAddMeal} 
      />
    </Layout>
  );
}
