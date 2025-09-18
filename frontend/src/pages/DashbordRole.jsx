import React, { useState } from "react";
import { Button, Table, Form, Modal } from "react-bootstrap";

const DashbordRole = () => {
  const [priorities, setPriorities] = useState([
    { id: 1, name: "Super Admin", priority: "High" },
    { id: 2, name: "Admin", priority: "Medium" },
    { id: 3, name: "User", priority: "Low" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newRole, setNewRole] = useState({ name: "", priority: "High" });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [viewMode, setViewMode] = useState(false);

  const handleShowAdd = () => {
    setEditMode(false);
    setViewMode(false);
    setNewRole({ name: "", priority: "High" });
    setShowModal(true);
  };

 
  const handleClose = () => {
    setShowModal(false);
    setEditMode(false);
    setViewMode(false)
    setEditId(null);
    setNewRole({ name: "", priority: "High" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewRole({ ...newRole, [name]: value });
  };

  const handleAddRole = () => {
    if (!newRole.name) {
      alert("Please enter role name!");
      return;
    }
    const newId = priorities.length ? priorities[priorities.length - 1].id + 1 : 1;
    setPriorities([...priorities, { id: newId, ...newRole }]);
    handleClose();
  };


  const handleEdit = (role) => {
    setEditMode(true);
    setViewMode(false);
    setEditId(role.id);
    setNewRole({ name: role.name, priority: role.priority });
    setShowModal(true);
  };

  const handleUpdateRole = () => {
    if (!newRole.name) {
      alert("Please enter role name!");
      return;
    }
    const updatedRoles = priorities.map((role) =>
      role.id === editId ? { id: editId, ...newRole } : role
    );
    setPriorities(updatedRoles);
    handleClose();
  };

  const handleView = (role) => {
    setEditMode(false);
    setViewMode(true);
    setNewRole({ name: role.name, priority: role.priority });
    setShowModal(true);
  };


  const handleDelete = (id) => {
    const updatedRoles = priorities.filter((role) => role.id !== id);
    setPriorities(updatedRoles);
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
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <h3 className="mb-0">Manage Role</h3>
        <Button variant="success" onClick={handleShowAdd}>
          + Add Role
        </Button>
      </div>

    
      <div style={{ overflowX: "auto" }}>
        <Table bordered hover>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {priorities.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="success"
                    size="sm"
                    className="me-2"
                    onClick={() => handleView(item)}
                  >
                    View
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            {viewMode ? "View Role" : editMode ? "Edit Role" : "Add Role"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Task Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Your Role"
                name="name"
                value={newRole.name}
                onChange={handleChange}
                disabled={viewMode}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          {!viewMode && (
            <Button
              variant="success"
              onClick={editMode ? handleUpdateRole : handleAddRole}
            >
              {editMode ? "Update Role" : "Add Role"}
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default DashbordRole;
