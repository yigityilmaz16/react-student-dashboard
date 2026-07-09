import StudentList from "./StudentList"
import Header from './Header'
import StudentForm from "./StudentForm"
import { useState } from "react";

function App(){
  const [students, setStudents] = useState([
    {
    id: 1,
    name: "Yiğit",
    department: "Bilgisayar",
    gpa: 3.84
  },
  {
    id: 2,
    name: "Ahmet",
    department: "Makine",
    gpa: 2.45
  },
  {
    id: 3,
    name: "Ayşe",
    department: "Elektrik",
    gpa: 3.20
  }
  ]);
  const [editingStudent, setEditingStudent] = useState(null);

  function handleEdit(student){
    setEditingStudent(student);
  }

  function updateStudent(updatedStudent) {
    const updatedStudents = students.map((student) =>
      student.id === updatedStudent.id ? updatedStudent : student
    );
    setStudents(updatedStudents);
    setEditingStudent(null);
  }

 function addStudent(yeniOgrenci) {
  const yeniListe = [...students, yeniOgrenci];
  setStudents(yeniListe);
}
function deleteStudent(id){
  const yeniListe= students.filter(student => student.id !== id);
  setStudents(yeniListe);
}
return(
  <>
  <Header countStudents={students.length} />
  <StudentForm addStudent={addStudent} editingStudent={editingStudent} updateStudent={updateStudent} />
  <StudentList students={students} deleteStudent={deleteStudent} onEdit={handleEdit} />
  
  </>
)
}
export default App;
