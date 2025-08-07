import React, { useState, useMemo } from 'react';
import Card from '../components/Card';
import FloatingButton from '../components/navigation/FloatingButton';
import Navbar from '../components/navigation/Navbar';
import '../assets/styles/pages/mycharacters.css';

// Define a type for the character object
type Character = {
  id: number;
  image: string;
  title: string;
  description: string;
};

const MyCharacters: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const characters: Character[] = [
    {
      id: 1,
      image: 'https://via.placeholder.com/300',
      title: 'Character 1',
      description: 'Description of Character 1.',
    },
    {
      id: 2,
      image: 'https://via.placeholder.com/300',
      title: 'Character 2',
      description: 'Description of Character 2.',
    },
    {
      id: 3,
      image: 'https://via.placeholder.com/300',
      title: 'Character 3',
      description: 'Description of Character 3.',
    },
  ];

  const filteredCharacters = useMemo(() => {
    return characters.filter((character) =>
      character.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [characters, searchTerm]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  return (
    <>
      <Navbar />
      <main className="main-content">
        <div className="search-bar">
          <h2>My Characters</h2>
          <input
            type="text"
            placeholder="Search characters..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>
        <div className="character-grid">
          {filteredCharacters.map(({ id, image, title, description }) => (
            <Card
              key={id}
              image={image}
              title={title}
              description={description}
            />
          ))}
        </div>
      </main>
      <FloatingButton />
    </>
  );
};

export default React.memo(MyCharacters);