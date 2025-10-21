import React, { useEffect, useState } from "react";
import TaskService from "./api/TaskService";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  InputGroup,
  Toast,
  ToastContainer,
} from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [task, setTask] = useState({ id: null, title: "", description: "", completed: false });
  const [search, setSearch] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", variant: "" });

  const toggleStatus = (t) => {
  const updatedTask = { ...t, completed: !t.completed };
  TaskService.updateTask(t.id, updatedTask).then(() => {
    showToast(
      updatedTask.completed
        ? "Task marked as completed ✅"
        : "Task marked as pending ⏳",
      "info"
    );
    loadTasks();
  });
};



  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    TaskService.getAllTasks().then((res) => {
      setTasks(res.data);
      setFilteredTasks(res.data);
    });
  };

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.title.trim() || !task.description.trim()) return;

    if (isEditing) {
      TaskService.updateTask(task.id, task).then(() => {
        showToast("Task updated successfully ✅", "success");
        setIsEditing(false);
        setTask({ id: null, title: "", description: "" });
        loadTasks();
      });
    } else {
      TaskService.createTask(task).then(() => {
        showToast("Task added successfully 🎯", "success");
        setTask({ id: null, title: "", description: "" });
        loadTasks();
      });
    }
  };

  const handleDelete = (id) => {
    TaskService.deleteTask(id).then(() => {
      showToast("Task deleted ❌", "danger");
      loadTasks();
    });
  };

  const handleEdit = (t) => {
    setTask({ id: t.id, title: t.title, description: t.description });
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setTask({ id: null, title: "", description: "" });
    setIsEditing(false);
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    const filtered = tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(value) ||
        t.description.toLowerCase().includes(value)
    );
    setFilteredTasks(filtered);
  };

  // 🧁 Toast function
  const showToast = (message, variant) => {
    setToast({ show: true, message, variant });
    setTimeout(() => setToast({ show: false, message: "", variant: "" }), 3000);
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-lg border-0">
            <Card.Body>
              <h2 className="text-center mb-4 text-primary">📝 Task Manager</h2>

              {/* 🔎 Search bar */}
              <InputGroup className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={handleSearch}
                />
                <Button
                  variant="outline-secondary"
                  onClick={() => {
                    setSearch("");
                    setFilteredTasks(tasks);
                  }}
                >
                  ❌ Clear
                </Button>
              </InputGroup>

              {/* 🧾 Task form */}
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={5}>
                    <Form.Control
                      type="text"
                      name="title"
                      placeholder="Task title"
                      value={task.title}
                      onChange={handleChange}
                    />
                  </Col>
                  <Col md={5}>
                    <Form.Control
                      type="text"
                      name="description"
                      placeholder="Description"
                      value={task.description}
                      onChange={handleChange}
                    />
                  </Col>
                  <Col md={2} className="d-flex gap-2">
                    <Button
                      variant={isEditing ? "success" : "primary"}
                      type="submit"
                      className="w-100"
                    >
                      {isEditing ? "Update" : "Add"}
                    </Button>
                    {isEditing && (
                      <Button
                        variant="secondary"
                        type="button"
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </Button>
                    )}
                  </Col>
                </Row>
              </Form>

              <hr className="my-4" />

              {/* 📋 Task list */}
              {filteredTasks.length === 0 ? (
                <p className="text-center text-muted">No tasks found</p>
              ) : (
                <ul className="list-group">
  {filteredTasks.map((t) => (
    <li
      key={t.id}
      className={`list-group-item d-flex justify-content-between align-items-center ${
        t.completed ? "list-group-item-success" : ""
      }`}
    >
      <div>
        <strong style={{ textDecoration: t.completed ? "line-through" : "none" }}>
          {t.title}
        </strong>
        <div className="text-muted small">{t.description}</div>
      </div>
      <div className="d-flex gap-2">
        <Button
          variant={t.completed ? "outline-success" : "outline-secondary"}
          size="sm"
          onClick={() => toggleStatus(t)}
        >
          {t.completed ? "✅ Done" : "⏳ Pending"}
        </Button>
        <Button variant="outline-warning" size="sm" onClick={() => handleEdit(t)}>
          ✏️
        </Button>
        <Button variant="outline-danger" size="sm" onClick={() => handleDelete(t.id)}>
          ❌
        </Button>
      </div>
    </li>
  ))}
</ul>

              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* 🍞 Toast Container */}
      <ToastContainer position="bottom-end" className="p-3">
        <Toast
          bg={toast.variant}
          onClose={() => setToast({ show: false, message: "", variant: "" })}
          show={toast.show}
          delay={3000}
          autohide
        >
          <Toast.Body className="text-white fw-bold">
            {toast.message}
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </Container>
  );
}

export default App;
