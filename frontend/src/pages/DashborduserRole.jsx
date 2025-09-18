import React, { useState } from "react";
import { Button, Table, Form, Modal } from "react-bootstrap";

const DashbordRole = () => {
  const [priorities, setPriorities] = useState([
    { id: 1, title: "create UI", priority: "High" },
    { id: 2, title: "Frontend ", priority: "Medium" },
    { id: 3, title: "Navigation page", priority: "Low" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newRole, setNewRole] = useState({ title: "", priority: "High" });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [viewMode, setViewMode] = useState(false);

  // Open modal to add new role
  const handleShowAdd = () => {
    setEditMode(false);
    setViewMode(false);
    setNewRole({ title: "", priority: "High" });
    setShowModal(true);
  };


  const handleClose = () => {
    setShowModal(false);
    setEditMode(false);
    setViewMode(false);
    setEditId(null);
    setNewRole({ title: "", priority: "High" });
  };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewRole({ ...newRole, [name]: value });
  };

  const handleAddRole = () => {
    if (!newRole.title) {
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
    setNewRole({ title: role.title, priority: role.priority });
    setShowModal(true);
  };

  const handleUpdateRole = () => {
    if (!newRole.title) {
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
    setNewRole({ title: role.title, priority: role.priority });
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
     
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <h3 className="mb-0">Manage User Role</h3>
        <Button variant="success" onClick={handleShowAdd}>
          + Assign New Role
        </Button>
      </div>

    
      <div style={{ overflowX: "auto" }}>
        <Table bordered hover>
          <thead>
            <tr>
              <th>Id</th>
              <th>User</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {priorities.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>{item.priority}</td>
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
                placeholder="Enter task name"
                name="title"
                value={newRole.title}
                onChange={handleChange}
                disabled={viewMode}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Priority</Form.Label>
              <Form.Select
                name="priority"
                value={newRole.priority}
                onChange={handleChange}
                disabled={viewMode}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </Form.Select>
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
