import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import '../assets/styles/pages/rpgsystems.css';
import Navbar from '../components/navigation/Navbar';
import TormentaLogo from '../assets/img/Logo-Tormenta20.jpg';
import SkyfallLogo from '../assets/img/Logo-Skyfall-RPG.png';
import OrdemLogo from '../assets/img/Logo-Ordem-Paranormal.png';
import KalymbaLogo from '../assets/img/Logo-Kalymba-RPG.jpg';

// Define a type for the system object
type System = {
  id: number;
  image: string;
  title: string;
  description: string;
};

const RPGSystems: React.FC = () => {
  const navigate = useNavigate();

  const systems: System[] = [
    {
      id: 1,
      image: TormentaLogo, // Use the imported image
      title: 'Tormenta 20',
      description: 'Description of System 1.',
    },
    {
      id: 2,
      image: SkyfallLogo,
      title: 'Skyfall RPG',
      description: 'Description of System 2.',
    },
    {
      id: 3,
      image: OrdemLogo,
      title: 'Ordem Paranormal',
      description: 'Description of System 3.',
    },
    {
      id: 4,
      image: KalymbaLogo,
      title: 'Kalymba RPG',
      description: 'Description of System 4.',
    },
  ];

  const handleSystemClick = useCallback((systemId: number) => {
    navigate(`/createt20?system=${systemId}`);
  }, [navigate]);

  return (
    <>
      <Navbar />
      <main className="rpg-systems-content">
        <h2>Sistemas de RPG</h2>
        <div className="rpg-systems-grid">
          {systems.map(({ id, image, title, description }) => (
            <Card
              key={id}
              image={image}
              title={title}
              description={description}
              onClick={() => handleSystemClick(id)}
            />
          ))}
        </div>
      </main>
    </>
  );
};

export default RPGSystems; // Removed React.memo for simplicity