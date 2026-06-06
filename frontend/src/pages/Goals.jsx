import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Goals() {
  const { user } = useAuth();
  const [goals, setGoals] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    targetValue: "",
    currentValue: "",
    unit: "",
    startDate: "",
    targetDate: "",
  });

  const loadGoals = () => {
    API.get(`/goals/user/${user.id}`).then((res) => setGoals(res.data));
  };

  useEffect(() => {
    if (user) loadGoals();
  }, [user]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createGoal = async (e) => {
    e.preventDefault();

    await API.post("/goals", {
      ...form,
      userId: user.id,
      username: user.username,
      targetValue: Number(form.targetValue),
      currentValue: Number(form.currentValue),
      status: "In Progress",
    });

    setForm({
      title: "",
      description: "",
      targetValue: "",
      currentValue: "",
      unit: "",
      startDate: "",
      targetDate: "",
    });

    loadGoals();
  };

  const updateProgress = async (goalId) => {
    const value = prompt("Enter current progress value:");
    if (!value) return;

    await API.put(`/goals/${goalId}/progress/${value}`);
    loadGoals();
  };

  return (
    <>
      <Navbar />
      <main className="app-shell">
        <div className="page">
          <h1>Fitness Goals</h1>
          <p>Create goals and track your progress.</p>

          <form className="post-form" onSubmit={createGoal}>
            <input name="title" placeholder="Goal title" value={form.title} onChange={handleChange} required />
            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />

            <div className="form-row">
              <input name="targetValue" type="number" placeholder="Target value" value={form.targetValue} onChange={handleChange} required />
              <input name="currentValue" type="number" placeholder="Current value" value={form.currentValue} onChange={handleChange} required />
            </div>

            <div className="form-row">
              <input name="unit" placeholder="Unit kg/km/days" value={form.unit} onChange={handleChange} required />
              <input name="startDate" type="date" value={form.startDate} onChange={handleChange} required />
            </div>

            <input name="targetDate" type="date" value={form.targetDate} onChange={handleChange} required />

            <button type="submit">Create Goal</button>
          </form>

          <div className="feed-list">
            {goals.map((goal) => (
              <div className="feed-card" key={goal.id}>
                <div className="feed-header">
                  <strong>{goal.title}</strong>
                  <span>{goal.status}</span>
                </div>

                <p>{goal.description}</p>
                <h2>
                  {goal.currentValue}/{goal.targetValue} {goal.unit}
                </h2>

                <button className="small-btn" onClick={() => updateProgress(goal.id)}>
                  Update Progress
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

export default Goals;