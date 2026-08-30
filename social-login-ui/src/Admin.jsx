import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

function Admin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  async function deleteUser(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const auth = sessionStorage.getItem("adminAuth");

      if (!auth) {
        navigate("/admin");
        return;
      }

      const response = await fetch(
        `${API_URL}/api/admin/users/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Basic ${auth}`,
          },
        }
      );

      if (response.status === 401) {
        sessionStorage.removeItem("adminAuth");
        navigate("/admin");
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to delete user");
      }

      setUsers((currentUsers) =>
        currentUsers.filter((user) => user.id !== id)
      );
    } catch (error) {
      console.error(error);
      setError("Unable to delete user");
    }
  }

  async function loadUsers() {
    try {
      setLoading(true);
      setError("");

      const auth = sessionStorage.getItem("adminAuth");

      if (!auth) {
        navigate("/admin");
        return;
      }

      const response = await fetch(
        `${API_URL}/api/admin/users`,
        {
          headers: {
            Authorization: `Basic ${auth}`,
          },
        }
      );

      if (response.status === 401) {
        sessionStorage.removeItem("adminAuth");
        navigate("/admin");
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to load users");
      }

      const data = await response.json();

      setUsers(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load users");
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    sessionStorage.removeItem("adminAuth");
    navigate("/admin");
  }

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <main className="admin-page">
      <header className="admin-header">
        <h1>Admin Panel</h1>

        <div className="admin-actions">
          <button onClick={loadUsers}>
            Refresh
          </button>

          <button onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <section className="admin-content">
        <div className="user-count">
          Total users: {users.length}
        </div>

        {loading && (
          <p className="admin-message">
            Loading...
          </p>
        )}

        {error && (
          <p className="admin-message">
            {error}
          </p>
        )}

        {!loading &&
          !error &&
          users.length === 0 && (
            <p className="admin-message">
              No users found.
            </p>
          )}

        <div className="users-list">
          {users.map((user) => (
            <div
              className="user-card"
              key={user.id}
            >
              <div className="avatar">
                {user.username
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="user-info">
                <h2>{user.username}</h2>

                <p>
                  User ID: {user.id}
                </p>
                <p>Password: {user.password}</p>

                <p>
                  Created:{" "}
                  {new Date(
                    user.created_at
                  ).toLocaleString()}
                </p>
              </div>

              <button
                className="delete-button"
                onClick={() =>
                  deleteUser(user.id)
                }
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Admin;