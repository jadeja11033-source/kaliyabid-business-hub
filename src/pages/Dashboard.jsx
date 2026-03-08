import { useState } from 'react';
import { PROJECT_DATA } from '../data/projects';

function Dashboard() {
  const [projects, setProjects] = useState(PROJECT_DATA);
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('');

  const addProject = (e) => {
    e.preventDefault();
    if(!name || !budget) return;

    const newProject = {
      id: projects.length + 1,
      name: name,
      area: "Kaliyabid", // Default area for now
      status: "Active",
      budget: `₹${budget}`
    };

    setProjects([...projects, newProject]);
    setName('');
    setBudget('');
  };

  return (
    <div className="p-20">
      {/* Form Section */}
      <form onSubmit={addProject} className="add-form">
        <input 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Business Name" 
        />
        <input 
          value={budget} 
          onChange={(e) => setBudget(e.target.value)} 
          placeholder="Budget (e.g. 20000)" 
        />
        <button type="submit">Add Project</button>
      </form>

      {/* Display Section */}
      <div className="card-container">
        {projects.map(item => (
          <div key={item.id} className="biz-card">
            <h3>{item.name}</h3>
            <p>Location: {item.area}</p>
            <p>Budget: {item.budget}</p>
            <span className={item.status === 'Active' ? 'tag-green' : 'tag-yellow'}>
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;