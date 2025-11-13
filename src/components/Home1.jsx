import { useEffect, useState } from "react";

const Home = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: ""
  });

  // Fetch users
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    fetch("http://localhost:5000/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Error fetching users:", error));
  };

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add User
  const handleAdd = (e) => {
    e.preventDefault();

    fetch("http://localhost:5000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then((res) => res.json())
      .then(() => {
        alert("User Added!");
        setFormData({ id: "", name: "", email: "" });
        fetchUsers();
      })
      .catch((err) => console.error("Error adding user:", err));
  };

  // Update User
  const handleUpdate = (e) => {
    e.preventDefault();

    if (!formData.id) {
      alert("Please enter a valid ID to update user!");
      return;
    }

    fetch(http://localhost:5000/users/${formData.id}, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then((res) => res.json())
      .then(() => {
        alert("User Updated!");
        setFormData({ id: "", name: "", email: "" });
        fetchUsers();
      })
      .catch((err) => console.error("Error updating user:", err));

      
  };

  // Update User
  const handleUpdate = (e) => {
    e.preventDefault();

    if (!formData.id) {
      alert("Please enter a valid ID to update user!");
      return;
    }

    fetch(http://localhost:5000/users/${formData.id}, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then((res) => res.json())
      .then(() => {
        alert("User Updated!");
        setFormData({ id: "", name: "", email: "" });
        fetchUsers();
      })
      .catch((err) => console.error("Error updating user:", err));

      
  };
// Update User
  const handleUpdate = (e) => {
    e.preventDefault();

    if (!formData.id) {
      alert("Please enter a valid ID to update user!");
      return;
    }

    fetch(http://localhost:5000/users/${formData.id}, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then((res) => res.json())
      .then(() => {
        alert("User Updated!");
        setFormData({ id: "", name: "", email: "" });
        fetchUsers();
      })
      .catch((err) => console.error("Error updating user:", err));

      
  };
// Update User
  const handleUpdate = (e) => {
    e.preventDefault();

    if (!formData.id) {
      alert("Please enter a valid ID to update user!");
      return;
    }

    fetch(http://localhost:5000/users/${formData.id}, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then((res) => res.json())
      .then(() => {
        alert("User Updated!");
        setFormData({ id: "", name: "", email: "" });
        fetchUsers();
      })
      .catch((err) => console.error("Error updating user:", err));
w
      
  };


  return (
    <div className="d-flex flex-column align-items-center p-4">
      <h4 className="mb-4">Quotes Information</h4>

      {/* Form */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="border p-3 mb-4 rounded"
        style={{ width: "350px" }}
      >
        <h5 className="text-center mb-3">User Form</h5>

        <div className="mb-2">
          <label className="form-label">ID</label>
          <input
            type="number"
            name="id"
            className="form-control"
            value={formData.id}
            onChange={handleChange}
            placeholder="Enter ID"
            required
          />
        </div>

        <div className="mb-2">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter name"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />
        </div>

        <div className="d-flex justify-content-between">
          <button className="btn btn-primary w-50 me-2" onClick={handleAdd}>
            Add User
          </button>

          <button className="btn btn-success w-50" onClick={handleUpdate}>
            Update User
          </button>
        </div>
      </form>

      {/* Display Users */}
      <div className="row d-flex justify-content-center w-100">
        <table
          className="table table-bordered text-center"
          style={{ maxWidth: "700px" }}
        >
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;