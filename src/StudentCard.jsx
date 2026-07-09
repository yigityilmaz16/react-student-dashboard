function StudentCard({student, deleteStudent, onEdit}) {
    return(
        <div style={{border: "1px solid black", margin: "10px", padding: "10px"}}>       
            <p> 👤 {student.name}</p>
            <p> 🎓 {student.department}</p>
            <p> 📊 {student.gpa}</p>
            <p> {student.gpa<3 ? "Başarısız" : "Başarılı"}</p>
            <button onClick={() => deleteStudent(student.id)}> Sil </button>
            <button onClick={()=> onEdit(student)}> Düzenle </button>
        </div>
    );
}

export default StudentCard;
