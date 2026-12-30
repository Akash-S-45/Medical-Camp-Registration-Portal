import { useEffect, useState } from "react";
import "./Admin.css";

function Admin() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const token = localStorage.getItem("adminToken");

        const response = await fetch(
          "https://medical-camp-backend-dki6.onrender.com/api/registrations",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch registrations");
        }

        setRegistrations(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load registrations. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin-login";
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="brand-icon">+</span>
          <h2>MediCamp</h2>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="admin-nav">
          <a href="#overview" className="active">
            <span>▦</span> Dashboard
          </a>

          <a href="#registrations">
            <span>♙</span> Registrations
          </a>

          <a href="/">
            <span>⌂</span> Main Website
          </a>
        </nav>

        <div className="sidebar-bottom">
          <button onClick={handleLogout}>
            <span>↪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to MediCamp Admin Panel</p>
          </div>

          <div className="admin-profile">
            <span className="profile-icon">A</span>
            <div>
              <strong>Administrator</strong>
              <small>Admin</small>
            </div>
          </div>
        </header>

        {/* Overview */}
        <section id="overview" className="admin-overview">
          <div>
            <p>Dashboard Overview</p>
            <h2>Welcome Back!</h2>
            <span>Manage your medical camp registrations here.</span>
          </div>
        </section>

        {/* Summary Card */}
        <section className="admin-stats">
          <div className="stat-card">
            <div className="stat-icon">♙</div>
            <div>
              <p>Total Registrations</p>
              <h2>{loading ? "..." : error ? "--" : registrations.length}</h2>
              <span>Registered participants</span>
            </div>
          </div>
        </section>

        {/* Registration Table */}
        <section id="registrations" className="admin-content">
          <div className="section-heading">
            <div>
              <h2>Registrations</h2>
              <p>View all registered participants</p>
            </div>
            <span className="total-badge">{registrations.length} Records</span>
          </div>

          {loading && <p className="admin-message">Loading registrations...</p>}

          {error && <p className="admin-error">{error}</p>}

          {!loading && !error && (
            <>
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Age</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Camp</th>
                    </tr>
                  </thead>

                  <tbody>
                    {registrations.length > 0 ? (
                      registrations.map((registration, index) => (
                        <tr key={registration.id}>
                          <td>{index + 1}</td>
                          <td className="participant-name">
                            {registration.name}
                          </td>
                          <td>{registration.age}</td>
                          <td>{registration.email}</td>
                          <td>{registration.phone}</td>
                          <td>
                            <span className="camp-badge">
                              {registration.camp}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="empty-message">
                          No registrations found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="admin-cards">
                {registrations.map((registration, index) => (
                  <div className="admin-card" key={registration.id}>
                    <h3>{registration.name}</h3>
                    <p>
                      <strong>ID:</strong> {index + 1}
                    </p>
                    <p>
                      <strong>Age:</strong> {registration.age}
                    </p>
                    <p>
                      <strong>Email:</strong> {registration.email}
                    </p>
                    <p>
                      <strong>Phone:</strong> {registration.phone}
                    </p>
                    <p>
                      <strong>Camp:</strong> {registration.camp}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default Admin;
