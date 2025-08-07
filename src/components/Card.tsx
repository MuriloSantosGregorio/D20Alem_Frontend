import React from 'react';

interface CardProps {
  image: string;
  title: string;
  description: string;
  onClick?: () => void; // Add onClick prop
}

const Card: React.FC<CardProps> = ({ image, title, description, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <img src={image} alt={title} />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Card;