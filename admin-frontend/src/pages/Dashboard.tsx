export default function Dashboard() {
  return (
    <div>
      <h1>MMORPG Admin Dashboard</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
        <div className="card">
          <h3>Users</h3>
          <p>Manage game users and accounts</p>
        </div>
        <div className="card">
          <h3>Characters</h3>
          <p>View and edit player characters</p>
        </div>
        <div className="card">
          <h3>Items</h3>
          <p>Create and manage game items</p>
        </div>
        <div className="card">
          <h3>Inventory</h3>
          <p>Manage character inventories</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h2>API Documentation</h2>
        <p>Access the Swagger API documentation at: <a href="http://localhost:3000/api/docs" target="_blank" style={{ color: '#4CAF50' }}>http://localhost:3000/api/docs</a></p>
      </div>
    </div>
  );
}
