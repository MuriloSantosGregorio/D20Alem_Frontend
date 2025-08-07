import React, { useState } from 'react';
import StepNavigation from '../components/navigation/StepNavigation';
import Navbar from '../components/navigation/Navbar';
import RaceSelection from '../components/characterCreation/RaceSelection';
import ClassSelection from '../components/characterCreation/ClassSelection';
import BackgroundSelection from '../components/characterCreation/BackgroundSelection';
import AttributeSelection from '../components/characterCreation/AttributeSelection';
import GodSelection from '../components/characterCreation/GodSelection';
import Summary from '../components/characterCreation/Summary';
import { useLocation } from 'react-router-dom';
import '../assets/styles/pages/creationt20.css';
import {
  races,
  classes,
  backgrounds,
  gods,
  ATTRIBUTE_NAMES,
  POINT_BUY_COSTS,
  TOTAL_POINTS,
  abilityDescriptions,
  getRacialBonuses,
  Class,
  Race,
  Background,
  God,
} from '../constants';

const CharacterCreation: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const systemId = searchParams.get('system'); // Get the system ID from the URL

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedRace, setSelectedRace] = useState<string | null>(null);
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);
  const [selectedBackground, setSelectedBackground] = useState<Background | null>(null);
  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);
  const [selectedGod, setSelectedGod] = useState<God | null>(null);
  const [selectedPower, setSelectedPower] = useState<string | null>(null);
  const [attributes, setAttributes] = useState<Record<string, number>>({
    Strength: 0,
    Dexterity: 0,
    Constitution: 0,
    Intelligence: 0,
    Wisdom: 0,
    Charisma: 0,
  });
  const [pointsRemaining, setPointsRemaining] = useState(TOTAL_POINTS);

  const racialBonuses = selectedRace ? getRacialBonuses(selectedRace) : {};

  const adjustAttribute = (attr: string, change: number) => {
    const newValue = attributes[attr] + change;

    // Ensure the new value is within the valid range (-1 to 4)
    if (newValue < -1 || newValue > 4) {
      return;
    }

    // Calculate the cost difference
    const currentCost = POINT_BUY_COSTS.find((cost) => cost.base === attributes[attr])?.cost || 0;
    const newCost = POINT_BUY_COSTS.find((cost) => cost.base === newValue)?.cost || 0;
    const costDifference = newCost - currentCost;

    // Ensure the user has enough points (or can gain points for -1)
    if (pointsRemaining - costDifference >= 0) {
      setAttributes({ ...attributes, [attr]: newValue });
      setPointsRemaining(pointsRemaining - costDifference);
    }
  };

  const handleConfirmAttributes = () => {
    if (pointsRemaining > 0) {
      alert('Please spend all attribute points before continuing.');
      return;
    }

    localStorage.setItem('attributes', JSON.stringify(attributes));
    setCurrentStep(5);
  };

  const handleModularTraitSelect = (raceName: string, traitName: string, choice: string) => {
    console.log(`Selected ${choice} for ${traitName} in ${raceName}`);
    // Update your character state or data here
  };

  const steps = ['1. Attributes', '2. Race', '3. Class', '4. Background', '5. God', '6. Summary'];

  return (
    <>
      <Navbar />
      <main className="character-creation">
        <StepNavigation steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />
        {currentStep === 1 && (
          <AttributeSelection
            attributes={attributes}
            racialBonuses={racialBonuses}
            pointsRemaining={pointsRemaining}
            abilityDescriptions={abilityDescriptions}
            onAdjustAttribute={adjustAttribute}
            onConfirmAttributes={() => {
              handleConfirmAttributes()
              setCurrentStep(2);
            }}
          />
        )}
        {currentStep === 2 && (
          <RaceSelection
            races={races}
            selectedRace={selectedRace}
            onSelectRace={(race) => setSelectedRace(race)} // Pass the race name (string)
            onModularTraitSelect={handleModularTraitSelect}
            onConfirmRace={() => {
              alert(`You have selected the ${selectedRace} race!`);
              setCurrentStep(3);
            }}
          />
        )}
        {currentStep === 3 && (
          <ClassSelection
            onClassSelected={(cls: Class) => {
              setSelectedClass(cls);
              setCurrentStep(4);
            }}
          />
        )}
        {currentStep === 4 && (
          <BackgroundSelection
            backgrounds={backgrounds}
            selectedBackground={selectedBackground}
            selectedTraits={selectedTraits}
            onSelectBackground={(background) => setSelectedBackground(background)}
            onSelectTrait={(trait) =>
              setSelectedTraits((prev) =>
                prev.includes(trait) ? prev.filter((t) => t !== trait) : prev.length < 2 ? [...prev, trait] : prev
              )
            }
            onConfirmBackground={() => {
              if (selectedTraits.length === 2) {
                alert(`You have selected the ${selectedBackground?.name} background with traits: ${selectedTraits.join(', ')}!`);
                setCurrentStep(5);
              } else {
                alert('Please select exactly 2 traits.');
              }
            }}
          />
        )}
        {currentStep === 5 && (
          <GodSelection
            gods={gods}
            selectedGod={selectedGod}
            selectedPower={selectedPower}
            onSelectGod={(god) => setSelectedGod(god)}
            onSelectPower={(power) => setSelectedPower(power)}
            onConfirmGod={() => {
              if (selectedGod && !selectedPower) {
                alert('Please select a power for your god.');
              } else {
                alert(
                  selectedGod
                    ? `You have selected the ${selectedGod.name} god with the power: ${selectedPower}!`
                    : 'You have chosen not to select a god.'
                );
                setCurrentStep(6);
              }
            }}
          />
        )}
        {currentStep === 6 && (
          <Summary
            selectedRace={selectedRace ? races.find(r => r.name === selectedRace) || null : null}
            selectedClass={selectedClass}
            selectedBackground={selectedBackground}
            selectedTraits={selectedTraits}
            attributes={attributes}
            racialBonuses={racialBonuses}
            selectedGod={selectedGod}
            selectedPower={selectedPower}
            onComplete={() => {
              alert('Character creation complete!');
              // Here you would typically save the character and navigate away
            }}
          />
        )}
      </main>
    </>
  );
};

export default CharacterCreation;