import React, { useState } from "react";
import { Button, Table } from "react-bootstrap";

const DashbordPriority = () => {
  const [priorities, setPriorities] = useState([
    { id: 1, role: "Frontend Developer", name: "High" },
    { id: 2, role: "Backend Developer", name: "Medium" },
    { id: 3, role: "DevOps Developer", name: "Low" },
  ]);

  const handleAddPriority = () => {
    const role = prompt("Enter role:");
    const name = prompt("Enter priority:");
    if (role && name) {
      const newPriority = { id: priorities.length + 1, role, name };
      setPriorities([...priorities, newPriority]);
    }
  };

  const handleEditPriority = (id) => {
    const priority = priorities.find((p) => p.id === id);
    const role = prompt("Edit role:", priority.role);
    const name = prompt("Edit priority:", priority.name);
    if (role && name) {
      setPriorities(priorities.map((p) => (p.id === id ? { ...p, role, name } : p)));
    }
  };

  const handleDeletePriority = (id) => {
    if (window.confirm("Are you sure you want to delete this priority?")) {
      setPriorities(priorities.filter((p) => p.id !== id));
    }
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
        <h3 className="mb-0">Manage Priority</h3>
        <Button variant="success" onClick={handleAddPriority}>
          + Add Priority
        </Button>
      </div>

      <h4>Priority Table</h4>
      <div style={{ overflowX: "auto" }}>
        <Table bordered hover>
          <thead>
            <tr>
              <th>Id</th>
              <th>Role</th>
              <th>Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {priorities.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.role}</td>
                <td>{item.name}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => handleEditPriority(item.id)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDeletePriority(item.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default DashbordPriority;
