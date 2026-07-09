import { useState, useEffect } from "react";
function StudentForm({ addStudent, editingStudent, updateStudent }) {
    const [isim,setIsim] = useState("");
    const [bolum,setBolum] = useState("");
    const [gpa,setGpa] = useState("");

    useEffect(() => {
  if (editingStudent) {
    setIsim(editingStudent.name);
    setBolum(editingStudent.department);
    setGpa(String(editingStudent.gpa));
  } else {
    setIsim("");
    setBolum("");
    setGpa("");
  }
}, [editingStudent]);

    function handleSubmit() {
        const ogrenci = {
            id: editingStudent ? editingStudent.id : Date.now(),
            name: isim,
            department: bolum,
            gpa: Number(gpa)
        };

        if (editingStudent) {
            updateStudent(ogrenci);
        } else {
            addStudent(ogrenci);
        }
        
        if (!isim || !bolum || !gpa) {
            alert("Lütfen tüm alanları doldurun.");
            return;
        }
        setIsim("");
        setBolum("");
        setGpa("");
    }

    return(
        <>
            <input type="text" placeholder="İsim" value={isim} onChange={(e)=>setIsim(e.target.value)} />
            <input type="text" placeholder="Bölüm" value={bolum} onChange={(e)=>setBolum(e.target.value)} />
            <input type="number" placeholder="GPA" value={gpa} onChange={(e)=>setGpa(e.target.value)} />
            <button onClick={handleSubmit}> {editingStudent ? "Güncelle" : "Ekle"} </button>
        </>

    );
}

export default StudentForm;
