import { useState } from 'react';

function AddTaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!title || !subject || !dueDate) {
      alert('Please fill in all fields');
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title,
      subject: subject,
      dueDate: dueDate
    };

    onAddTask(newTask);

    setTitle('');
    setSubject('');
    setDueDate('');
  }

  return (
    <div className="task-form">
      <h2>Add New Assignment</h2>

      <form onSubmit={handleSubmit}>
        <label>Assignment Title</label>
        <input
          type="text"
          placeholder="Enter assignment title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <label>Subject</label>
        <input
          type="text"
          placeholder="Enter subject"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
        />

        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />

        <button type="submit">
          Add Assignment
        </button>
      </form>
    </div>
  );
}

export default AddTaskForm;
