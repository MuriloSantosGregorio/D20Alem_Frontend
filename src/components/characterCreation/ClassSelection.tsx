import React, { useState } from 'react';
import '../../assets/styles/components/classSelection.css';
import { classes } from '../../constants';

interface Ability {
  name: string;
  description: string;
}

interface Class {
  name: string;
  initialPV: number;
  pvPerLevel: string;
  pmPerLevel: number;
  proficiencies: string[];
  expertises: string[];
  selectableExpertises: number;
  fixedExpertises: string[];
  abilities: Ability[];
  image: string;
}

interface ClassSelectionProps {
  onClassSelected: (cls: Class) => void;
}

const ClassSelection: React.FC<ClassSelectionProps> = ({ onClassSelected }) => {
  const levels = [1, 2, 3, 4, 5];
  const [selectedClasses, setSelectedClasses] = useState<{ [key: number]: string }>({});
  const [selectedExpertises, setSelectedExpertises] = useState<{ [key: number]: string[] }>({});
  const [currentLevel, setCurrentLevel] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'selection' | 'details'>('selection');
  const [selectedClassToView, setSelectedClassToView] = useState<Class | null>(null);

  const handleLevelClick = (level: number) => {
    // Verifica se o nível anterior foi preenchido (exceto para o nível 1)
    const isUnlocked = level === 1 || !!selectedClasses[level - 1];
    if (isUnlocked) {
      setCurrentLevel(level);
      setViewMode('selection');
    }
  };

  const handleClassClick = (cls: Class) => {
    setSelectedClassToView(cls);
    setViewMode('details');
  };

  const handleBackToSelection = () => {
    setViewMode('selection');
  };

  const handleExpertiseSelection = (expertise: string) => {
    const currentExpertises = selectedExpertises[currentLevel] || [];
    if (currentExpertises.includes(expertise)) {
      setSelectedExpertises(prev => ({
        ...prev,
        [currentLevel]: currentExpertises.filter(e => e !== expertise)
      }));
    } else if (currentExpertises.length < (selectedClassToView?.selectableExpertises || 0)) {
      setSelectedExpertises(prev => ({
        ...prev,
        [currentLevel]: [...currentExpertises, expertise]
      }));
    }
  };

  const handleClassConfirm = () => {
    if (selectedClassToView) {
      if (onClassSelected) {
        onClassSelected(selectedClassToView);
      }
    }
  };

  return (
    <div className="classes-container">
      {/* Navegação de níveis (1/3 da largura) */}
      <div className="level-navigation">
        <h2>Níveis</h2>
        <ul>
          {levels.map(level => {
            const isUnlocked = level === 1 || !!selectedClasses[level - 1];
            const isSelected = currentLevel === level;
            const hasClass = !!selectedClasses[level];

            return isUnlocked ? (
              <li
                key={level}
                className={`level-card ${isSelected ? 'selected' : ''}`}
                onClick={() => handleLevelClick(level)}
              >
                <h3>Nível {level}</h3>
                {hasClass && <div className="class-badge">{selectedClasses[level]}</div>}
              </li>
            ) : null;
          })}
        </ul>
      </div>

      {/* Conteúdo principal (2/3 da largura) */}
      <div className="class-main-content">
        {viewMode === 'selection' ? (
          <>
            <h2>Selecione uma Classe para o Nível {currentLevel}</h2>
            <div className="class-grid">
              {classes.map(cls => (
                <div
                  key={cls.name}
                  className="class-card"
                  onClick={() => handleClassClick(cls)}
                >
                  <div className="class-image">
                    {cls.image ? (
                      <img src={cls.image} alt={cls.name} />
                    ) : (
                      <div className="image-placeholder">{cls.name.charAt(0)}</div>
                    )}
                  </div>
                  <h3>{cls.name}</h3>
                  <div className="class-stats">
                    <span>PV: {cls.initialPV}</span>
                    <span>PM: {cls.pmPerLevel}/nível</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          selectedClassToView && (
            <div className="class-details-view">
              <button className="back-button" onClick={handleBackToSelection}>
                ← Voltar para seleção
              </button>

              <h2>{selectedClassToView.name}</h2>

              <div className="class-header">
                <div className="class-image-large">
                  {selectedClassToView.image ? (
                    <img src={selectedClassToView.image} alt={selectedClassToView.name} />
                  ) : (
                    <div className="image-placeholder-large">
                      {selectedClassToView.name.charAt(0)}
                    </div>
                  )}
                </div>

                <div className="class-basic-info">
                  <div className="info-row">
                    <span>PV Inicial:</span>
                    <span>{selectedClassToView.initialPV}</span>
                  </div>
                  <div className="info-row">
                    <span>PV por Nível:</span>
                    <span>{selectedClassToView.pvPerLevel}</span>
                  </div>
                  <div className="info-row">
                    <span>PM por Nível:</span>
                    <span>{selectedClassToView.pmPerLevel}</span>
                  </div>
                </div>
              </div>

              <div className="class-section">
                <h3>Proficiências</h3>
                <div className="proficiency-list">
                  {selectedClassToView.proficiencies.map((prof, i) => (
                    <span key={i} className="proficiency-tag">{prof}</span>
                  ))}
                </div>
              </div>

              <div className="class-section">
                <h3>Expertises Fixas</h3>
                <div className="expertise-list">
                  {selectedClassToView.fixedExpertises.map((exp, i) => (
                    <span key={i} className="expertise-tag">{exp}</span>
                  ))}
                </div>
              </div>

              {selectedClassToView.selectableExpertises > 0 && (
                <div className="class-section">
                  <h3>Escolha {selectedClassToView.selectableExpertises} Expertises:</h3>
                  <div className="expertise-grid">
                    {selectedClassToView.expertises.map((expertise, i) => (
                      <div
                        key={i}
                        className={`expertise-option ${selectedExpertises[currentLevel]?.includes(expertise) ? 'selected' : ''
                          }`}
                        onClick={() => handleExpertiseSelection(expertise)}
                      >
                        {expertise}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="class-section">
                <h3>Habilidades</h3>
                <div className="abilities-grid">
                  {selectedClassToView.abilities.map((ability, i) => (
                    <div key={i} className="ability-card" title={ability.description}>
                      {ability.name}
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="confirm-button"
                onClick={handleClassConfirm}
                disabled={
                  selectedClassToView.selectableExpertises > 0 &&
                  (!selectedExpertises[currentLevel] ||
                    selectedExpertises[currentLevel].length < selectedClassToView.selectableExpertises)
                }
              >
                Confirmar {selectedClassToView.name} para Nível {currentLevel}
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ClassSelection;

function onClassSelected(selectedClassToView: Class) {
  throw new Error('Function not implemented.');
}
