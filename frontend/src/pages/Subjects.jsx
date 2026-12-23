import {
  BookOpen,
  ClipboardList
} from 'lucide-react';

function Subjects({ assignments }) {
  const subjects = [...new Set(
    assignments.map((assignment) => assignment.subject)
  )];

  return (
    <div className="page-content">
      <header className="page-header">
        <div>
          <h1>My Subjects</h1>
          <p>Organize and track your university subjects.</p>
        </div>
        <div className="subject-total">
          <BookOpen size={22} />
          <span>{subjects.length} Subjects</span>
        </div>
      </header>

      <div className="subjects-container">
        {subjects.length === 0 ? (
          <div className="empty-state">
            <BookOpen size={40} />
            <h3>No subjects yet</h3>
            <p>Add an assignment to see its subject here.</p>
          </div>
        ) : (
          subjects.map((subject, index) => {
            const subjectAssignments = assignments.filter(
              (assignment) => assignment.subject === subject
            );

            return (
              <div className="subject-card" key={subject}>
                <div className="subject-icon">
                  <BookOpen size={24} />
                </div>

                <h3>{subject}</h3>

                <div className="subject-details">
                  <ClipboardList size={17} />
                  <span>
                    {subjectAssignments.length} Assignments
                  </span>
                </div>

                <div className="subject-progress">
                  <div
                    className="subject-progress-fill"
                    style={{
                      width: `${
                        subjectAssignments.length > 0
                          ? subjectAssignments.filter(
                              (task) => task.status === 'Completed'
                            ).length / subjectAssignments.length * 100
                          : 0
                      }%`
                    }}
                  />
                </div>

                <p className="subject-progress-label">
                  {subjectAssignments.filter(
                    (task) => task.status === 'Completed'
                  ).length} completed
                </p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Subjects;
