import { useEffect, useState } from "react";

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

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>
      <button
        onClick={() => {
          localStorage.removeItem("adminToken");
          window.location.href = "/admin-login";
        }}
      >
        Logout
      </button>
      <p>Registered Participants</p>

      {loading && <p>Loading registrations...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <>
          <h3>Total Registrations: {registrations.length}</h3>

          {/* Desktop Table */}
          <div className="admin-table-wrapper">
            <table>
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
                      <td>{registration.name}</td>
                      <td>{registration.age}</td>
                      <td>{registration.email}</td>
                      <td>{registration.phone}</td>
                      <td>{registration.camp}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No registrations found.</td>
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
    </div>
  );
}

export default Admin;
