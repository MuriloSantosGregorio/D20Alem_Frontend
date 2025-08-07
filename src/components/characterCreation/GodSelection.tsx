import React from 'react';
import '../../assets/styles/components/godSelection.css';

interface Power {
  name: string;
  description: string;
}

interface God {
  name: string;
  description: string;
  beliefsAndGoals: string;
  sacredSymbol: string;
  energyType: 'positive' | 'negative' | 'any';
  favoriteWeapon: string;
  obligationsAndRestrictions: string;
  devotedRaces: string[];
  devotedClasses: string[];
  powers: Power[];
}

interface GodSelectionProps {
  gods: God[];
  selectedGod: God | null;
  selectedPower: string | null;
  onSelectGod: (god: God | null) => void;
  onSelectPower: (power: string | null) => void;
  onConfirmGod: () => void;
}

const GodSelection: React.FC<GodSelectionProps> = ({
  gods,
  selectedGod,
  selectedPower,
  onSelectGod,
  onSelectPower,
  onConfirmGod,
}) => {
  return (
    <div id="step-5" className="section active">
      <h1>Choose Your God (Optional)</h1>
      <div className="gods-container">
        {/* God List */}
        <div className="god-list">
          <div
            className={`god-card ${selectedGod === null ? 'selected' : ''}`}
            onClick={() => {
              onSelectGod(null);
              onSelectPower(null);
            }}
          >
            <h3>None</h3>
          </div>
          {gods.map((god) => (
            <div
              key={god.name}
              className={`god-card ${selectedGod?.name === god.name ? 'selected' : ''}`}
              onClick={() => {
                onSelectGod(god);
                onSelectPower(null);
              }}
            >
              <h3>{god.name}</h3>
            </div>
          ))}
        </div>

        {/* God Details */}
        <div className="god-details">
          {selectedGod ? (
            <div className="god-info">
              <h2>{selectedGod.name}</h2>
              <p>{selectedGod.description}</p>

              {/* New Fields */}
              <div className="field-center">
                <h3>Beliefs and Goals:</h3>
                <p>{selectedGod.beliefsAndGoals}</p>
              </div>

              <div className="field-center">
                <h3>Obligations and Restrictions:</h3>
                <p>{selectedGod.obligationsAndRestrictions}</p>
              </div>

              <div className="field-row">
                <h3>Sacred Symbol:</h3>
                <p>{selectedGod.sacredSymbol}</p>
              </div>

              <div className="field-row">
                <h3>Energy Type:</h3>
                <p>{selectedGod.energyType}</p>
              </div>

              <div className="field-row">
                <h3>Favorite Weapon:</h3>
                <p>{selectedGod.favoriteWeapon}</p>
              </div>

              <div className="field-row">
                <h3>Devoted Races:</h3>
                <p>{selectedGod.devotedRaces.join(', ')}</p>
              </div>

              <div className="field-row">
                <h3>Devoted Classes:</h3>
                <p>{selectedGod.devotedClasses.join(', ')}</p>
              </div>

              {/* Powers */}
              <h3>Powers</h3>
              <ul>
                {selectedGod.powers.map((power) => (
                  <li
                    key={power.name}
                    className={`power ${selectedPower === power.name ? 'selected' : ''}`}
                    onClick={() => onSelectPower(power.name)}
                    title={power.description}
                  >
                    {power.name}
                  </li>
                ))}
              </ul>

              {/* Confirm Button */}
              <button
                className="confirmation-button"
                onClick={onConfirmGod}
                disabled={selectedGod && !selectedPower}
              >
                Confirm {selectedGod.name}
              </button>
            </div>
          ) : (
            <div id="default-message">
              <p>No god selected. You may proceed without choosing a god.</p>
              <button className="confirmation-button" onClick={onConfirmGod}>
                Confirm No God
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GodSelection;