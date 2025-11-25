import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './home.css';

const PortfolioBuilder = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [form, setForm] = useState({
    name: '', bio: '', education: '', skills: '',
    projects: '', experience: '', contact: '', image: ''
  });
  const [editing, setEditing] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/portfolio', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data) {
        setPortfolio(res.data);
        setForm(res.data);
        setEditing(true);
      }
    } catch (err) {
      console.error('Error fetching portfolio:', err);
    }
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = e => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => setForm(prev => ({ ...prev, image: reader.result }));
    if (file) reader.readAsDataURL(file);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put('http://localhost:5000/api/portfolio', form, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('http://localhost:5000/api/portfolio', form, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      fetchPortfolio();
      alert('Portfolio saved successfully!');
    } catch (err) {
      alert('Failed to save portfolio.');
    }
  };

  return (
    <div className="form-container">
      <h2>Portfolio Builder</h2>
      <form onSubmit={handleSubmit}>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required /><br />
        <textarea name="bio" placeholder="Short Bio" value={form.bio} onChange={handleChange} /><br />
        <input type="text" name="education" placeholder="Education" value={form.education} onChange={handleChange} /><br />
        <input type="text" name="skills" placeholder="Skills" value={form.skills} onChange={handleChange} /><br />
        <input type="text" name="projects" placeholder="Projects" value={form.projects} onChange={handleChange} /><br />
        <input type="text" name="experience" placeholder="Experience" value={form.experience} onChange={handleChange} /><br />
        <input type="text" name="contact" placeholder="Contact Info" value={form.contact} onChange={handleChange} /><br />
        <button type="submit">{editing ? 'Update Portfolio' : 'Save Portfolio'}</button>
      </form>

      {portfolio && (
        <div className="portfolio-preview">
          <h2>Preview</h2>
          {portfolio.image && <img src={portfolio.image} alt="Profile" style={{ maxWidth: '150px', borderRadius: '10px' }} />}
          <h3>{portfolio.name}</h3>
          <p><strong>Bio:</strong> {portfolio.bio}</p>
          <p><strong>Education:</strong> {portfolio.education}</p>
          <p><strong>Skills:</strong> {portfolio.skills}</p>
          <p><strong>Projects:</strong> {portfolio.projects}</p>
          <p><strong>Experience:</strong> {portfolio.experience}</p>
          <p><strong>Contact:</strong> {portfolio.contact}</p>
        </div>
      )}
    </div>
  );
};

export default PortfolioBuilder;