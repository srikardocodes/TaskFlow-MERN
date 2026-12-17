 
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending"
  });

  const navigate = useNavigate();

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await API.get("/tasks");
      setTasks(response.data.tasks || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Create or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTask) {
        await API.put(`/tasks/${editingTask}`, formData);
      } else {
        await API.post("/tasks", formData);
      }

      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        status: "Pending"
      });

      setEditingTask(null);
      setShowForm(false);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingTask(task._id);

    setFormData({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status
    });

    setShowForm(true);
  };

  // Delete task
  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this task?");

    if (!confirmed) return;

    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <h1>TaskFlow</h1>

        <button onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">

        <div className="dashboard-title">
          <div>
            <h2>My Dashboard</h2>
            <p>Manage your tasks and stay productive.</p>
          </div>

          <button
            className="add-task-btn"
            onClick={() => {
              setEditingTask(null);
              setFormData({
                title: "",
                description: "",
                priority: "Medium",
                status: "Pending"
              });
              setShowForm(!showForm);
            }}
          >
            + Add New Task
          </button>
        </div>

        {/* Statistics */}
        <div className="stats-container">

          <div className="stat-card">
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <p>{pendingTasks}</p>
          </div>

          <div className="stat-card">
            <h3>In Progress</h3>
            <p>{inProgressTasks}</p>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <p>{completedTasks}</p>
          </div>

        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <form className="task-form" onSubmit={handleSubmit}>

            <h3>{editingTask ? "Edit Task" : "Create New Task"}</h3>

            <input
              type="text"
              name="title"
              placeholder="Task title"
              value={formData.title}
              onChange={handleChange}
              maxLength={100}
              required
            />

            <textarea
              name="description"
              placeholder="Task description"
              value={formData.description}
              onChange={handleChange}
              maxLength={500}
            />

            <label>Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            <button type="submit">
              {editingTask ? "Update Task" : "Create Task"}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingTask(null);
              }}
            >
              Cancel
            </button>

          </form>
        )}

        {/* Task List */}
        <section className="tasks-section">
          <h2>My Tasks</h2>

          {loading && <p>Loading tasks...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && tasks.length === 0 && !error && (
            <p>No tasks available. Create your first task!</p>
          )}

          <div className="task-list">

            {tasks.map((task) => (
              <div className="task-card" key={task._id}>

                <div className="task-card-header">
                  <h3>{task.title}</h3>

                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </div>

                <p>{task.description}</p>

                <p className="task-status">
                  Status: {task.status}
                </p>

                <div className="task-actions">

                  <button onClick={() => handleEdit(task)}>
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(task._id)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))}

          </div>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
