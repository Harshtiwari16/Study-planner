import { useEffect, useState } from "react";
import "./StudyPlanner.css";

const demoPlans = [
  { id: 1, title: "Math Revision", subject: "Algebra", duration: "2h", priority: "High", progress: 75 },
  { id: 2, title: "Physics Quiz", subject: "Mechanics", duration: "1h 30m", priority: "Medium", progress: 40 },
  { id: 3, title: "Chemistry Notes", subject: "Organic", duration: "3h", priority: "Low", progress: 90 },
];

export default function StudyPlanner() {
  const [plans, setPlans] = useState([]);
  const [filter, setFilter] = useState("All");

  const [form, setForm] = useState({
    title: "",
    subject: "",
    duration: "",
    priority: "High",
  });

  
  useEffect(() => {
    setPlans(demoPlans);
  }, []);

 
  useEffect(() => {
    localStorage.setItem("plans", JSON.stringify(plans));
  }, [plans]);

  const addTask = () => {
    if (!form.title || !form.subject || !form.duration) {
      alert("Fill all fields");
      return;
    }

    const newTask = {
      id: Date.now(),
      ...form,
      progress: 0,
    };

    setPlans([newTask, ...plans]);

    setForm({
      title: "",
      subject: "",
      duration: "",
      priority: "High",
    });
  };

  const deleteTask = (id) => {
    setPlans(plans.filter((p) => p.id !== id));
  };

  const badge = (p) => {
    if (p === "High") return "danger";
    if (p === "Medium") return "warning";
    return "success";
  };

  const filtered =
    filter === "All" ? plans : plans.filter((p) => p.priority === filter);

  return (
    <div className="planner-wrapper bg-light ">
      <div className="container">

        {/* HEADER */}
        <div className="planner-header">
          <h2>
            <i className="bi bi-journal-bookmark-fill me-2"></i>
           Smart Study Planner
          </h2>

          <select
            className="form-select w-auto"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        {/* ADD TASK */}
        <div className="card add-card shadow">
          <div className="card-body">
            <h5>
              <i className="bi bi-plus-circle-fill me-2"></i>
              Add New Task
            </h5>

            <div className="row g-3 mt-2">
              <div className="col-md-3">
                <input
                  className="form-control"
                  placeholder="Title"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />
              </div>

              <div className="col-md-3">
                <input
                  className="form-control"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                />
              </div>

              <div className="col-md-3">
                <input
                  className="form-control"
                  placeholder="Duration"
                  value={form.duration}
                  onChange={(e) =>
                    setForm({ ...form, duration: e.target.value })
                  }
                />
              </div>

              <div className="col-md-3">
                <select
                  className="form-select"
                  value={form.priority}
                  onChange={(e) =>
                    setForm({ ...form, priority: e.target.value })
                  }
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>

            <button onClick={addTask} className="btn btn-primary mt-3">
              <i className="bi bi-check-circle-fill me-1"></i>
              Add Task
            </button>
          </div>
        </div>

       {/* cards.... */}
        <div className="row g-4 mt-4">
          {filtered.map((p) => (
            <div className="col-md-4" key={p.id}>
              <div className="card task-card shadow h-100">

                <button
                  className="btn btn-sm btn-danger delete-btn"
                  onClick={() => deleteTask(p.id)}
                >
                  <i className="bi bi-trash3-fill"></i>
                </button>

                {/* <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <h5>{p.title}</h5>
                    <span className={`badge bg-${badge(p.priority)}`}>
                      {p.priority}
                    </span>
                  </div>

                  <p className="text-muted">
                    <i className="bi bi-book-fill me-1"></i>
                    {p.subject}
                  </p>

                  <p className="text-muted">
                    <i className="bi bi-clock-fill me-1"></i>
                    {p.duration}
                  </p>

                  <small>Progress</small>
                  <div className="progress ">
                    <div
                      className="progress-bar"
                      style={{ width: `${p.progress}%` }}
                    >
                      {p.progress}%
                    </div>
                  </div>
                </div> */}

                <div className="card-body premium-card">

  <div className="d-flex justify-content-between align-items-center mb-2">
    <h5 className="fw-semibold mb-0 text-dark">{p.title}</h5>

    <span className={`badge rounded-pill bg-${badge(p.priority)}`}>
      {p.priority}
    </span>
  </div>

  <p className="text-secondary mb-1">
    <i className="bi bi-book-fill me-2 text-primary"></i>
    {p.subject}
  </p>

  <p className="text-secondary mb-3">
    <i className="bi bi-clock-fill me-2 text-success"></i>
    {p.duration}
  </p>

  <small className="text-muted fw-semibold">Progress</small>

  <div className="progress premium-progress mt-1">
    <div
      className="progress-bar progress-bar-striped progress-bar-animated"
      style={{ width: `${p.progress}%` }}
    >
      {p.progress}%
    </div>
  </div>

</div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
