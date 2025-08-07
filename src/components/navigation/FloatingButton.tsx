import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import '../../assets/styles/components/floatingButton.css';

interface FloatingButtonProps {
  onClick?: () => void;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({ onClick }) => {
  const navigate = useNavigate(); // Initialize useNavigate

  const handleClick = () => {
    if (onClick) {
      onClick(); // Call the provided onClick handler if it exists
    } else {
      navigate('/systems'); // Redirect to the RPG Systems page
    }
  };

  return (
    <button className="floating-button" onClick={handleClick}>
      +
    </button>
  );
};

export default FloatingButton;