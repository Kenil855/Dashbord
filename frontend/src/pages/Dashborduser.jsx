import React, { useState } from "react";
import { Card, Button, Table, Modal } from "react-bootstrap";

const DashbordUser = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Alice", mobile: "12323434567", email: "12@gmail", password: "dem56" },
    { id: 2, name: "Bob", mobile: "45623423456", email: "34r@gmail", password: "dem32" },
    { id: 3, name: "peter", mobile: "78934556787", email: "56y@gmail", password: "dem45" },
  ]);

  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);


  const handleAddUser = () => {
    const name = prompt("Enter user name:");
    const mobile = prompt("Enter mobile number:");
    const email = prompt("Enter email:");
    const password = prompt("Enter password:");
    if (name && mobile && email && password) {
      const newUser = {
        id: users.length + 1,
        name,
        mobile,
        email,
        password,
      };
      setUsers([...users, newUser]);
    }
  };


  const handleEditUser = (id) => {
    const user = users.find((u) => u.id === id);
    const name = prompt("Edit user name:", user.name);
    if (name) {
      setUsers(users.map((u) => (u.id === id ? { ...u, name } : u)));
    }
  };

 
  const handleDeleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const handleShowUser = (id) => {
    const user = users.find((u) => u.id === id);
    setSelectedUser(user);
    setShowModal(true);
  };

  return (
    <div
      style={{
        position: "absolute",
        top: "10%",
        left: "15%",
        width: "85%",
        height: "90%",
        padding: "20px",
        backgroundColor: "#f8f9fa",
        overflowY: "auto",
        boxSizing: "border-box",
      }}
    >
     
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <h3 className="mb-0">Manage User</h3>
        <Button variant="success" onClick={handleAddUser}>
          + Add User
        </Button>
      </div>

      <h4>User Table</h4>
      <div style={{ overflowX: "auto" }}>
        <Table bordered hover>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Password</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.mobile}</td>
                <td>{user.email}</td>
                <td>{user.password}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => handleEditUser(user.id)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    className="me-2"
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    Delete
                  </Button>
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => handleShowUser(user.id)}
                  >
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

     
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>User Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedUser ? (
            <>
              <p><strong>ID:</strong> {selectedUser.id}</p>
              <p><strong>Name:</strong> {selectedUser.name}</p>
              <p><strong>Mobile:</strong> {selectedUser.mobile}</p>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Password:</strong> {selectedUser.password}</p>
            </>
          ) : (
            <p>No user selected</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default DashbordUser;
