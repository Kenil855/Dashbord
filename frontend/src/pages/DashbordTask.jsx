import React, { useState } from "react";
import { Card, Button, Table, Form, Modal } from "react-bootstrap";

const DashbordTask = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design Homepage", assignee: "Alice", status: "Pending" },
    { id: 2, title: "Backend API", assignee: "Bob", status: "Completed" },
    { id: 3, title: "Testing", assignee: "Charlie", status: "In Progress" },
    { id: 4, title: "UI Fixes", assignee: "David", status: "Pending" },
  ]);

  const [filterStatus, setFilterStatus] = useState("All");
  const [filteredTasks, setFilteredTasks] = useState(tasks);


  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    assignee: "",
    status: "Pending",
  });
  const [editMode, setEditMode] = useState(false);
  const [viewMode, setViewMode] = useState(false);
  const [editId, setEditId] = useState(null);

 
  const handleFilter = () => {
    if (filterStatus === "All") {
      setFilteredTasks(tasks);
    } else {
      setFilteredTasks(tasks.filter((task) => task.status === filterStatus));
    }
  };

  const handleShowAdd = () => {
    setEditMode(false);
    setViewMode(false);
    setNewTask({ title: "", assignee: "", status: "Pending" });
    setShowModal(true);
  };


  const handleClose = () => {
    setShowModal(false);
    setEditMode(false);
    setViewMode(false);
    setEditId(null);
    setNewTask({ title: "", assignee: "", status: "Pending" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewTask({ ...newTask, [name]: value });
  };

  const handleAddTask = () => {
    if (!newTask.title || !newTask.assignee) {
      alert("Please fill in all fields!");
      return;
    }
    const newId = tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
    const taskToAdd = { id: newId, ...newTask };
    const updatedTasks = [...tasks, taskToAdd];
    setTasks(updatedTasks);
    setFilteredTasks(
      filterStatus === "All"
        ? updatedTasks
        : updatedTasks.filter((task) => task.status === filterStatus)
    );
    handleClose();
  };


  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
    setFilteredTasks(
      filterStatus === "All"
        ? updatedTasks
        : updatedTasks.filter((task) => task.status === filterStatus)
    );
  };

  
  const handleEdit = (task) => {
    setEditMode(true);
    setViewMode(false);
    setEditId(task.id);
    setNewTask({ title: task.title, assignee: task.assignee, status: task.status });
    setShowModal(true);
  };

  const handleUpdateTask = () => {
    if (!newTask.title || !newTask.assignee) {
      alert("Please fill in all fields!");
      return;
    }
    const updatedTasks = tasks.map((task) =>
      task.id === editId ? { id: editId, ...newTask } : task
    );
    setTasks(updatedTasks);
    setFilteredTasks(
      filterStatus === "All"
        ? updatedTasks
        : updatedTasks.filter((task) => task.status === filterStatus)
    );
    handleClose();
  };

  
  const handleView = (task) => {
    setEditMode(false);
    setViewMode(true);
    setNewTask({ title: task.title, assignee: task.assignee, status: task.status });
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
        <h3 className="mb-0">Manage Tasks</h3>
        <Button variant="success" onClick={handleShowAdd}>
          + Add Task
        </Button>
      </div>

   
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {tasks.map((task) => (
          <Card key={task.id} className="shadow-sm">
            <Card.Body>
              <Card.Title>{task.title}</Card.Title>
              <Card.Text>Assigned To: {task.assignee}</Card.Text>
              <Card.Text>Status: {task.status}</Card.Text>
              <Button variant="primary" size="sm" onClick={() => handleEdit(task)}>
                Edit
              </Button>{" "}
              <Button variant="danger" size="sm" onClick={() => handleDelete(task.id)}>
                Delete
              </Button>{" "}
              <Button variant="success" size="sm" onClick={() => handleView(task)}>
                View
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>

 
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "15px",
        }}
      >
        <h4 className="mb-0">Tasks Table</h4>

        <div style={{ display: "flex", gap: "10px" }}>
          <Form.Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </Form.Select>
          <Button variant="info" onClick={handleFilter}>
            Filter
          </Button>
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <Table bordered hover>
          <thead>
            <tr>
              <th>Task Name</th>
              <th>Assigned To</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((task) => (
              <tr key={task.id}>
                <td>{task.title}</td>
                <td>{task.assignee}</td>
                <td>{task.status}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => handleEdit(task)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    className="me-2"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </Button>
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => handleView(task)}
                  >
                    View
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
            {viewMode ? "View Task" : editMode ? "Edit Task" : "Add Task"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Task Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter task title"
                name="title"
                value={newTask.title}
                onChange={handleChange}
                disabled={viewMode}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Assignee</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter assignee"
                name="assignee"
                value={newTask.assignee}
                onChange={handleChange}
                disabled={viewMode}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                name="status"
                value={newTask.status}
                onChange={handleChange}
                disabled={viewMode}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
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
              onClick={editMode ? handleUpdateTask : handleAddTask}
            >
              {editMode ? "Update Task" : "Add Task"}
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default DashbordTask;
