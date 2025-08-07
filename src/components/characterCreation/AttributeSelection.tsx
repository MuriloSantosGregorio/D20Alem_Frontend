import React from 'react';
import { POINT_BUY_COSTS } from '../../constants'; // Import the updated POINT_BUY_COSTS
import '../../assets/styles/components/attributeSelection.css';

interface AttributeSelectionProps {
  attributes: Record<string, number>;
  racialBonuses: Record<string, number>;
  pointsRemaining: number;
  abilityDescriptions: Record<string, string>;
  onAdjustAttribute: (attr: string, change: number) => void;
  onConfirmAttributes: () => void;
}

const AttributeSelection: React.FC<AttributeSelectionProps> = ({
  attributes,
  racialBonuses,
  pointsRemaining,
  abilityDescriptions,
  onAdjustAttribute,
  onConfirmAttributes,
}) => {
  return (
    <div id="step-4" className="section active">
      <h1>Attribute Selection</h1>
      <p className="text-center">
        Points Remaining: <span id="pointsRemaining">{pointsRemaining}</span>
      </p>
      <div className="attribute-table">
        <table>
          <thead>
            <tr>
              <th>Attribute</th>
              <th>Base</th>
              <th>Racial Bonus</th>
              <th>Total</th>
              <th>Cost</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {Object.keys(attributes).map((attr) => {
              const base = attributes[attr];
              const racialBonus = racialBonuses[attr] || 0;
              const total = base + racialBonus;
              const cost = POINT_BUY_COSTS.find((cost) => cost.base === base)?.cost || 0;

              return (
                <tr key={attr}>
                  <td>
                    <span className="ability-hover" title={abilityDescriptions[attr]}>
                      {attr}
                    </span>
                  </td>
                  <td>{base}</td>
                  <td>{racialBonus}</td>
                  <td>{total}</td>
                  <td>{cost}</td>
                  <td>
                    <button
                      className="adjust-button"
                      onClick={() => onAdjustAttribute(attr, 1)}
                      disabled={base >= 4} // Disable if base is already at the maximum
                    >
                      +
                    </button>
                    <button
                      className="adjust-button"
                      onClick={() => onAdjustAttribute(attr, -1)}
                      disabled={base <= -1} // Disable if base is already at the minimum
                    >
                      -
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="text-center">
          <button
            id="confirmAttributes"
            className="confirmation-button"
            onClick={onConfirmAttributes}
            disabled={pointsRemaining > 0} // Disable if points are still remaining
          >
            Confirm Attributes
          </button>
        </div>
      </div>
    </div>
  );
};

export default AttributeSelection;