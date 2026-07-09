import StudentCard from "./StudentCard";
function StudentList({ students, deleteStudent, onEdit }) {
    return(
        <>
        {students.map((student) => (
            <StudentCard    key={student.id}
    student={student}
    deleteStudent={deleteStudent}
    onEdit={onEdit} />
        ))}
        </>
    );
}

export default StudentList;