import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const addStudent = (student) => {
    setStudents([
      ...students,
      student,
    ]);
  };

  const deleteStudent = (id) => {
    setStudents(
      students.filter(
        (student) =>
          student.id !== id
      )
    );
  };

  const filteredStudents =
    students.filter((student) =>
      student.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <>
      <Header />

      <div className="container">
        <h2>
          Total Students:
          {students.length}
        </h2>

        <input
          type="text"
          placeholder="Search Student"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <StudentForm
          addStudent={addStudent}
        />

        <StudentList
          students={filteredStudents}
          deleteStudent={
            deleteStudent
          }
        />
      </div>

      <Footer />
    </>
  );
}

export default App;