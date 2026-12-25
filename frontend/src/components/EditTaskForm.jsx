import { useState, useEffect, useRef } from 'react';

function EditTaskForm({ assignment, onUpdateTask, onCancel }) {
  const formRef = useRef(null);

  // Scroll the form into view when it opens, so the user can see it.
  useEffect(() => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const [title, setTitle] = useState(assignment.title);
  const [subject, setSubject] = useState(assignment.subject);
  const [dueDate, setDueDate] = useState(
    assignment.dueDate.slice(0, 10)
  );

  function handleSubmit(event) {
    event.preventDefault();

    if (!title || !subject || !dueDate) {
      alert('Please fill in all fields');
      return;
    }

    const updatedTask = {
      title,
      subject,
      dueDate
    };

    onUpdateTask(assignment._id, updatedTask);
  }

  return (
    <div className="task-form" ref={formRef}>
      <h2>Edit Assignment</h2>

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

        <button type="submit">Save Changes</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditTaskForm;
