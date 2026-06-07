function StudentList({
  students,
  deleteStudent,
}) {
  return (
    <>
      {students.map((student) => (
        <div key={student.id}>
          <h3>{student.name}</h3>

          <p>
            Roll No: {student.roll}
          </p>

          <p>
            Course: {student.course}
          </p>

          <button
            onClick={() =>
              deleteStudent(student.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </>
  );
}

export default StudentList;