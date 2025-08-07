import React from 'react';
import '../../assets/styles/components/backgroundSelection.css';

interface Background {
  name: string;
  description: string;
  skills: string[];
  powers: string[];
  items: string[]; // New property for items gained
}

interface BackgroundSelectionProps {
  backgrounds: Background[];
  selectedBackground: Background | null;
  selectedTraits: string[];
  onSelectBackground: (background: Background) => void;
  onSelectTrait: (trait: string) => void;
  onConfirmBackground: () => void;
}

const BackgroundSelection: React.FC<BackgroundSelectionProps> = ({
  backgrounds,
  selectedBackground,
  selectedTraits,
  onSelectBackground,
  onSelectTrait,
  onConfirmBackground,
}) => {
  return (
    <div id="step-3" className="section active">
      <h1>Choose Your Background</h1>
      <div className="backgrounds-container">
        <div className="background-list">
          {backgrounds.map((background) => (
            <div
              key={background.name}
              className={`background-card ${selectedBackground?.name === background.name ? 'selected' : ''}`}
              onClick={() => onSelectBackground(background)}
            >
              <h3>{background.name}</h3>
            </div>
          ))}
        </div>
        <div className="background-details">
          {selectedBackground ? (
            <div className="background-info">
              <h2>{selectedBackground.name}</h2>
              <p>{selectedBackground.description}</p>

              <div className="field-row">
                <h3>Items Gained:</h3>
                {/* Display items as a comma-separated paragraph */}
                <p>{selectedBackground.items.join(', ')}</p>
              </div>

              <div className="center-text">
                <h3>Skills:</h3>
                <ul>
                  {selectedBackground.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`trait ${selectedTraits.includes(skill) ? 'selected' : ''}`}
                      onClick={() => onSelectTrait(skill)}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                <h3>Powers:</h3>
                <ul>
                  {selectedBackground.powers.map((power) => (
                    <li
                      key={power}
                      className={`trait ${selectedTraits.includes(power) ? 'selected' : ''}`}
                      onClick={() => onSelectTrait(power)}
                    >
                      {power}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className="confirmation-button"
                onClick={onConfirmBackground}
                disabled={selectedTraits.length !== 2}
              >
                Confirm {selectedBackground.name}
              </button>
            </div>
          ) : (
            <div id="default-message">
              <p>Select a background to view its details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BackgroundSelection;