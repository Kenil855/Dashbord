import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Dashboard() {
  
  const [tasks, setTasks] = useState([
    { id: 1, title: "string", assignee: "Anil", status: "ToDo", priority: "Low" },
    { id: 2, title: "test", assignee: "Faizan", status: "In-Progress", priority: "Medium" },
    { id: 3, title: "work on healthcare admin page", assignee: "Anuj", status: "In-Progress", priority: "Medium" },
  ]);

  return (
    <div className="d-flex">
    
      <div className="bg-light border p-3" style={{ width: "200px", minHeight: "100vh" }}>
        <h5 className="mb-4">Menu</h5>
        <ul className="nav flex-column">
          <li className="nav-item">
            <a href="#" className="nav-link">Manage Task</a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link">Status</a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link">Priority</a>
          </li>
        </ul>
      </div>

    
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Manage Tasks</h3>
          <button className="btn btn-primary">+ Add Task</button>
        </div>

      
        <div className="d-flex mb-3">
          <select className="form-select me-2" style={{ width: "200px" }}>
            <option>All Assignees</option>
            <option>Anil</option>
            <option>Faizan</option>
            <option>Anuj</option>
          </select>

          <select className="form-select me-2" style={{ width: "200px" }}>
            <option>All Statuses</option>
            <option>ToDo</option>
            <option>In-Progress</option>
            <option>Completed</option>
          </select>

          <button className="btn btn-secondary">Filter</button>
        </div>

       
        <table className="table table-bordered text-center">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Assignee</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.id}</td>
                <td>{task.title}</td>
                <td>{task.assignee}</td>
                <td>{task.status}</td>
                <td>{task.priority}</td>
                <td>
                  <button className="btn btn-warning btn-sm me-2">Edit</button>
                  <button className="btn btn-danger btn-sm me-2">Delete</button>
                  <button className="btn btn-success btn-sm">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
