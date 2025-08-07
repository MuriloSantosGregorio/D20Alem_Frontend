import React from 'react';
import { Race } from '../../constants';
import '../../assets/styles/components/raceSelection.css';

interface RaceSelectionProps {
  races: Race[];
  selectedRace: string | null;
  onSelectRace: (race: string) => void;
  onConfirmRace: (selections: {
    allocatedPoints: string[];
    modularChoices: Record<string, string>;
  }) => void;
  onModularTraitSelect: (raceName: string, traitName: string, choice: string) => void;
}

const RaceSelection: React.FC<RaceSelectionProps> = ({
  races,
  selectedRace,
  onSelectRace,
  onConfirmRace,
  onModularTraitSelect,
}) => {
  const [modularChoices, setModularChoices] = React.useState<Record<string, string>>({});
  const [allocatedPoints, setAllocatedPoints] = React.useState<string[]>([]);

  // Find the details of the selected race
  const selectedRaceDetails = React.useMemo(() => {
    return races.find((r) => r.name === selectedRace);
  }, [selectedRace, races]);

  // Initialize or reset state when race changes
  React.useEffect(() => {
    if (selectedRaceDetails) {
      const points = selectedRaceDetails.bonusSelection?.points || 0;
      setAllocatedPoints(Array(points).fill(''));
      setModularChoices({});
    }
  }, [selectedRace]);

  // Handle selection of modular bonus attributes
  const handleAllocatePoint = (index: number, attribute: string) => {
    const newAllocatedPoints = [...allocatedPoints];
    newAllocatedPoints[index] = attribute;
    setAllocatedPoints(newAllocatedPoints);
  };

  // Handle selection of modular trait options
  const handleModularChoice = (traitName: string, choice: string) => {
    const newChoices = {
      ...modularChoices,
      [traitName]: choice,
    };
    setModularChoices(newChoices);

    if (selectedRace) {
      onModularTraitSelect(selectedRace, traitName, choice);
    }
  };

  // Calculate available attributes for selection
  const getAvailableAttributes = (currentIndex: number) => {
    if (!selectedRaceDetails?.bonusSelection) return [];
    
    // Attributes not selected in other dropdowns
    const otherSelections = allocatedPoints.filter((_, i) => i !== currentIndex);
    return selectedRaceDetails.bonusSelection.attributes.filter(
      attribute => !otherSelections.includes(attribute)
    );
  };

  // Handle confirmation
  const handleConfirm = () => {
    onConfirmRace({
      allocatedPoints,
      modularChoices
    });
  };

  return (
    <div id="step-1" className="section active">
      <h1>Choose Your Race</h1>
      <div className="races-container">
        {/* Race List */}
        <div className="race-list">
          {races.map((race) => (
            <div
              key={race.name}
              className={`race-card ${selectedRace === race.name ? 'selected' : ''}`}
              onClick={() => onSelectRace(race.name)}
              role="button"
              tabIndex={0}
              aria-label={`Select ${race.name}`}
            >
              <h3>{race.name}</h3>
            </div>
          ))}
        </div>

        {/* Race Details */}
        <div className="race-details">
          {selectedRaceDetails ? (
            <div className="race-info">
              <h2>{selectedRaceDetails.name}</h2>
              <img src={selectedRaceDetails.image} alt={selectedRaceDetails.name} />

              {/* Bonuses Section */}
              <div className="bonuses">
                <h3>Bonuses:</h3>
                <ul>
                  {selectedRaceDetails.bonuses.map((bonus, index) => (
                    <li key={index}>
                      {bonus.attribute}: {bonus.value >= 0 ? `+${bonus.value}` : bonus.value}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modular Bonuses Section */}
              {selectedRaceDetails.bonusSelection && (
                <div className="modular-bonuses">
                  <h3>Modular Bonuses:</h3>
                  <p>Distribute {selectedRaceDetails.bonusSelection.points} points:</p>
                  <ul>
                    {allocatedPoints.map((point, index) => {
                      const availableAttributes = getAvailableAttributes(index);
                      return (
                        <li key={index} className="modular-bonus-item">
                          <span>+{selectedRaceDetails.bonusSelection?.increment?.value || 1}</span>
                          <div className="dropdown">
                            <select
                              value={point}
                              onChange={(e) => handleAllocatePoint(index, e.target.value)}
                            >
                              <option value="">
                                {index === 0 ? 'Select first attribute' : `Select attribute ${index + 1}`}
                              </option>
                              {availableAttributes.map((attribute) => (
                                <option key={attribute} value={attribute}>
                                  {attribute}
                                </option>
                              ))}
                            </select>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Traits Section */}
              <div className="traits">
                <h3>Traits:</h3>
                <div className="traits-container">
                  {selectedRaceDetails.traits.map((trait) => (
                    <div key={trait.name} className="trait-card">
                      <h4>{trait.name}</h4>
                      <p>{trait.description}</p>
                      {trait.isModular && (
                        <div className="modular-trait-options">
                          <div className="dropdown">
                            <select
                              value={modularChoices[trait.name] || ''}
                              onChange={(e) => handleModularChoice(trait.name, e.target.value)}
                            >
                              <option value="">Select an option</option>
                              {trait.options?.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Confirmation Button */}
              <button
                className="confirmation-button"
                onClick={handleConfirm}
                disabled={!selectedRace}
              >
                Confirm {selectedRaceDetails.name}
              </button>
            </div>
          ) : (
            <div id="default-message">
              <p>Select a race to view its details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RaceSelection;