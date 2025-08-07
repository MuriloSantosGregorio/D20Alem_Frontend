import React from 'react';
import { Ability, God, Race, Class, Background } from '../../constants';
import '../../assets/styles/components/summary.css';

interface SummaryProps {
  selectedRace: Race | null;
  selectedClass: Class | null;
  selectedBackground: Background | null;
  selectedTraits: string[];
  attributes: Record<string, number>;
  racialBonuses: Record<string, number>;
  selectedGod: God | null;
  selectedPower: string | null;
  onComplete: () => void;
}

const Summary: React.FC<SummaryProps> = ({
  selectedRace,
  selectedClass,
  selectedBackground,
  selectedTraits,
  attributes,
  racialBonuses,
  selectedGod,
  selectedPower,
  onComplete,
}) => {
  // Calcula totais de atributos (base + bônus racial)
  const getTotalAttribute = (attr: string) =>
    attributes[attr] + (racialBonuses[attr] || 0);

  // Função para renderizar seções condicionalmente
  const renderSection = (title: string, content: React.ReactNode, isEmpty: boolean) => (
    <div className={`summary-card ${isEmpty ? 'empty-section' : ''}`}>
      <h2>{title}</h2>
      {isEmpty ? <p className="empty-message">Não selecionado</p> : content}
    </div>
  );

  return (
    <div id="step-6" className="summary-section">
      <h1 className="summary-title">Resumo do Personagem</h1>

      <div className="summary-grid">
        {/* Seção: Raça */}
        {renderSection(
          'Raça',
          selectedRace && (
            <>
              <h3>{selectedRace.name}</h3>
              <div className="bonuses-section">
                <h4>Bônus:</h4>
                <ul>
                  {selectedRace.bonuses.map((bonus, index) => (
                    <li key={index}>
                      {bonus.attribute}: {bonus.value >= 0 ? `+${bonus.value}` : bonus.value}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ),
          !selectedRace
        )}

        {/* Seção: Classe */}
        {renderSection(
          'Classe',
          selectedClass && (
            <>
              <h3>{selectedClass.name}</h3>
              <p>PV: {selectedClass.initialPV} (+{selectedClass.pvPerLevel}/nível)</p>
              <p>PM: {selectedClass.pmPerLevel}/nível</p>
              <div className="abilities">
                {selectedClass.abilities.slice(0, 3).map(ability => (
                  <span key={ability.name} title={ability.description}>
                    {ability.name}
                  </span>
                ))}
              </div>
            </>
          ),
          !selectedClass
        )}

        {/* Seção: Background */}
        {renderSection(
          'Background',
          selectedBackground && (
            <>
              <h3>{selectedBackground.name}</h3>
              <p>{selectedBackground.description}</p>
              <div className="traits-section">
                <h4>Traços Selecionados:</h4>
                <ul>
                  {selectedTraits.map((trait, index) => (
                    <li key={index}>{trait}</li>
                  ))}
                </ul>
              </div>
              <div className="items-section">
                <h4>Itens Iniciais:</h4>
                <p>{selectedBackground.items.join(', ')}</p>
              </div>
            </>
          ),
          !selectedBackground
        )}

        {/* Seção: Atributos (sempre visível) */}
        <div className="summary-card attributes-card">
          <h2>Atributos</h2>
          <table className="attributes-table">
            <thead>
              <tr>
                <th>Atributo</th>
                <th>Base</th>
                <th>Bônus</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(attributes).map((attr) => (
                <tr key={attr}>
                  <td>{attr}</td>
                  <td>{attributes[attr]}</td>
                  <td>{racialBonuses[attr] || 0}</td>
                  <td className={
                    getTotalAttribute(attr) >= 16 ? 'high-attribute' :
                      getTotalAttribute(attr) <= 8 ? 'low-attribute' : ''
                  }>
                    {getTotalAttribute(attr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Seção: Divindade */}
        {renderSection(
          'Divindade',
          selectedGod && (
            <>
              <h3>{selectedGod.name}</h3>
              <p>{selectedGod.description}</p>
              <div className="god-details">
                <p><strong>Arma Favorita:</strong> {selectedGod.favoriteWeapon}</p>
                {selectedPower && (
                  <p><strong>Poder Selecionado:</strong> {selectedPower}</p>
                )}
              </div>
            </>
          ),
          !selectedGod
        )}
      </div>

      {/* Botão de Confirmação */}
      <div className="summary-actions">
        <button
          className="confirmation-button"
          onClick={onComplete}
        >
          Finalizar Criação
        </button>
      </div>
    </div>
  );
};

export default Summary;