import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './home.css';

const PortfolioPreview = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <p>No portfolio data found. Please go back and submit the form.</p>;
  }

  const { image, title, bio, education, skills, projects, experience, contact } = state;

  return (
    <div className="portfolio-preview">
      <h1>{title}</h1>
      {image && <img src={image} alt="Profile" width="150" />}
      <p><strong>Bio:</strong> {bio}</p>
      <p><strong>Education:</strong> {education}</p>
      <p><strong>Skills:</strong> {skills}</p>
      <p><strong>Projects:</strong> {projects}</p>
      <p><strong>Experience:</strong> {experience}</p>
      <p><strong>Contact:</strong> {contact}</p>
      <button onClick={() => navigate('/')}>Back to Form</button>
    </div>
  );
};

export default PortfolioPreview;
