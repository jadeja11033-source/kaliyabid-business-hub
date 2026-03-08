import { PROJECT_DATA } from '../data/projects';

function Dashboard() {
  return (
    <div className="p-20">
      <h1>Active Business Projects</h1>
      <div className="card-container">
        {PROJECT_DATA.map(item => (
          <div key={item.id} className="biz-card">
            <h3>{item.name}</h3>
            <p>Location: {item.area}</p>
            <p>Budget: {item.budget}</p>
            {/* Conditional Styling: Status ke hisaab se color */}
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