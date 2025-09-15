import React, { useState, useEffect } from "react";
import { getUsers, addUser, updateUser, deleteUser } from "./services/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [formUser, setFormUser] = useState({
    id: null,
    name: "",
    email: "",
    phone: "",
    city: "",
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    getUsers().then((res) => setUsers(res.data));
  };

  // ✅ Add or Update User
  const handleSubmit = () => {
    if (!formUser.name || !formUser.email || !formUser.phone || !formUser.city) {
      return alert("Fill all fields...");
    }

    const userData = {
      ...formUser,
      address: { city: formUser.city },
    };

    if (formUser.id) {
      // Update
      updateUser(formUser.id, userData).then(() => {
        setUsers(users.map((u) => (u.id === formUser.id ? userData : u)));
        resetForm();
      });
    } else {
      // Add
      addUser(userData)
        .then((res) => {
          const addedUser = { ...res.data, address: { city: formUser.city } };
          setUsers([...users, addedUser]);
          resetForm();
        })
        .catch(() => {
          alert("Failed to add user");
        });
    }
  };

  const handleDeleteUser = (id) => {
    const oldUsers = [...users];
    setUsers(users.filter((u) => u.id !== id));
    deleteUser(id).catch(() => {
      alert("Failed to delete user");
      setUsers(oldUsers);
    });
  };

  const handleEditUser = (user) => {
    setFormUser({
      ...user,
      city: user.address?.city || "",
    });
  };

  const resetForm = () => {
    setFormUser({
      id: null,
      name: "",
      email: "",
      phone: "",
      city: "",
    });
  };

  return (
    <div className="container mt-4">
      {/* Header */}
      <div
        className="d-flex justify-content-between align-items-center mb-3 p-3 text-white rounded"
        style={{ backgroundColor: "#5b5b5bff" }}
      >
        <h4 className="m-0">Manage Users</h4>
      </div>

      {/* Row with Table + Form side by side */}
      <div className="row">
        {/* Users Table */}
        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <table className="table table-bordered table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>City</th>
                    <th>Phone</th>
                    <th style={{ width: "120px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.address?.city}</td>
                      <td>{u.phone}</td>
                      <td>
                        <button
                          onClick={() => handleEditUser(u)}
                          className="btn btn-sm btn-info me-2"
                        >
                                                      <i class="bi bi-pencil"></i>

                        </button>
                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          className="btn btn-sm btn-danger"
                        >
                           <i class="bi bi-trash"></i> 
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Single Form for Add / Edit */}
        <div className="col-md-4">
          <div className="card">
            <div className="card-body">
              <h5>{formUser.id ? "Edit User" : "Add New User"}</h5>
              <input
                type="text"
                placeholder="Name"
                value={formUser.name}
                onChange={(e) => setFormUser({ ...formUser, name: e.target.value })}
                className="form-control mb-2"
              />
              <input
                type="email"
                placeholder="Email"
                value={formUser.email}
                onChange={(e) =>
                  setFormUser({ ...formUser, email: e.target.value })
                }
                className="form-control mb-2"
              />
              <input
                type="text"
                placeholder="Phone"
                value={formUser.phone}
                onChange={(e) =>
                  setFormUser({ ...formUser, phone: e.target.value })
                }
                className="form-control mb-2"
              />
              <input
                type="text"
                placeholder="City"
                value={formUser.city}
                onChange={(e) => setFormUser({ ...formUser, city: e.target.value })}
                className="form-control mb-2"
              />

              <button className="btn btn-success w-100 mb-2" onClick={handleSubmit}>
                {formUser.id ? "Update" : "Add"}
              </button>

              {formUser.id && (
                <button className="btn btn-secondary w-100" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Users;
