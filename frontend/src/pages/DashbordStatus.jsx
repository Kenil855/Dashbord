import React, { useState } from "react";
import { Button, Table } from "react-bootstrap";

const DashbordStatus = () => {
  const [statuses, setStatuses] = useState([
    { id: 1, name: "Todo list" },
    { id: 2, name: "Dashboard" },
    { id: 3, name: "Blog" },
  ]);

  
  const handleAddStatus = () => {
    const name = prompt("Enter new status:");
    if (name) {
      const newStatus = {
        id: statuses.length + 1,
        name,
      };
      setStatuses([...statuses, newStatus]);
    }
  };

  const handleEditStatus = (id) => {
    const status = statuses.find((s) => s.id === id);
    const name = prompt("Edit status name:", status.name);
    if (name) {
      setStatuses(statuses.map((s) => (s.id === id ? { ...s, name } : s)));
    }
  };

  
  const handleDeleteStatus = (id) => {
    if (window.confirm("Are you sure you want to delete this status?")) {
      setStatuses(statuses.filter((s) => s.id !== id));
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
        <h3 className="mb-0">Manage Status</h3>
        <Button variant="success" onClick={handleAddStatus}>
          + Add Status
        </Button>
      </div>

     
      <h4>Status Table</h4>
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
            {statuses.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => handleEditStatus(item.id)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDeleteStatus(item.id)}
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

export default DashbordStatus;
