import './App.css';
import Sidebar from './components/Sidebar';
import {
  CheckCircle,
  Clock,
  ListTodo
} from 'lucide-react';
import SummaryCard from './components/SummaryCard';
import TaskCard from './components/TaskCard';
import { useState } from 'react';
import AddTaskForm from './components/AddTaskForm';

function App() {
  const [count, setCount] = useState(0);
  const [assignments, setAssignments] = useState([
  {
    id: 1,
    title: "Database Assignment",
    subject: "Database Management",
    dueDate: "28 December 2026"
  },
  {
    id: 2,
    title: "Networking Project",
    subject: "Computer Networks",
    dueDate: "30 December 2026"
  },
  {
    id: 3,
    title: "Programming Assignment",
    subject: "Programming",
    dueDate: "2 January 2027"
  }
  ]);
  function handleAddTask(newTask) {
  setAssignments([...assignments, newTask]);
  }

  function handleDeleteTask(taskId) {
    setAssignments(
      assignments.filter((assignment) => assignment.id !== taskId)
    );
  }


  return (
    <div className="dashboard">

      <Sidebar />

      <main className="main-content">

        <header className="welcome">
          <h1>Welcome to UniTrack!</h1>
          <p>Your University Life, Organized.</p>
        </header>
        <AddTaskForm onAddTask={handleAddTask} />
        <section className="card">
        <h3>Counter Test</h3>

        <p>{count}</p>

        <button onClick={() => setCount(count + 1)}>
          Increase
        </button>
        </section>
              
        <section className="summary-cards">

          <SummaryCard
            title="Total Tasks"
            count={12}
            icon={<ListTodo size={25} />}
          />

          <SummaryCard
            title="Pending Tasks"
            count={5}
            icon={<Clock size={25} />}
          />

          <SummaryCard
            title="Completed Tasks"
            count={7}
            icon={<CheckCircle size={25} />}
          />

        </section>


        
        
        <section className="upcoming-tasks">
          <h2>Upcoming Assignments</h2>

          {assignments.map((assignment) => (
            <TaskCard
              key={assignment.id}
              title={assignment.title}
              subject={assignment.subject}
              dueDate={assignment.dueDate}
              onDelete={() => handleDeleteTask(assignment.id)}
            />
          ))}

        </section>


      </main>

    </div>
  );
}

export default App;
