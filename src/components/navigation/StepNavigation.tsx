import React from 'react';
import '../../assets/styles/components/stepNavigation.css'

interface StepNavigationProps {
  steps: string[];
  currentStep: number;
  onStepClick: (step: number) => void;
}

const StepNavigation: React.FC<StepNavigationProps> = ({ steps, currentStep, onStepClick }) => {
  return (
    <div className="step-navigation">
      {steps.map((step, index) => (
        <div
          key={index}
          className={`step ${currentStep === index + 1 ? 'active' : ''}`}
          onClick={() => onStepClick(index + 1)}
        >
          {step}
        </div>
      ))}
    </div>
  );
};

export default StepNavigation;