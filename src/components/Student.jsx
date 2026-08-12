import { useEffect, useState } from "react";
import "./Student.css";

function Student() {
    // Student list
    const [students, setStudents] = useState([]);

    // Loading and error
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Form values
    const [studentId, setStudentId] = useState("");
    const [studentName, setStudentName] = useState("");
    const [branch, setBranch] = useState("");
    const [marks, setMarks] = useState("");

    // false = Add mode
    // true = Edit/Update mode
    const [editingStudent, setEditingStudent] = useState(false);


// delete student

    const handleDelete = async (id) => {
    try {
        const response = await fetch(
            `http://localhost:8081/students/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to delete student");
        }

        console.log("Student deleted:", id);

        setStudents((prevStudents) =>
            prevStudents.filter(
                (student) => student.studentId !== id
            )
        );

    } catch (error) {
        console.error("Error deleting student:", error);
    }
};

    // -----------------------------------
    // EDIT STUDENT
    // -----------------------------------
    const handleEdit = (student) => {
        console.log("EDIT MODE", student);

        setStudentId(student.studentId);
        setStudentName(student.studentName);
        setBranch(student.branch);
        setMarks(student.marks);

        setEditingStudent(true);
    };

    // -----------------------------------
    // ADD / UPDATE STUDENT
    // -----------------------------------
    const handleSubmit = async (e) => {
        e.preventDefault();

        const student = {
            studentId: Number(studentId),
            studentName: studentName,
            branch: branch,
            marks: Number(marks)
        };

        console.log("editingStudent =", editingStudent);
        console.log("Sending student =", student);

        try {
            const response = await fetch(
                "http://localhost:8081/students",
                {
                    method: editingStudent ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(student)
                }
            );

            if (!response.ok) {
                throw new Error("Request failed");
            }

            const data = await response.json();

            console.log(
                editingStudent
                    ? "Student updated:"
                    : "Student added:",
                data
            );

            // If editing, replace the existing student
            if (editingStudent) {
                setStudents((prevStudents) =>
                    prevStudents.map((s) =>
                        s.studentId === data.studentId
                            ? data
                            : s
                    )
                );
            }

            // If adding, add the new student
            else {
                setStudents((prevStudents) => [
                    ...prevStudents,
                    data
                ]);
            }

            // Clear form
            setStudentId("");
            setStudentName("");
            setBranch("");
            setMarks("");

            // Return to Add mode
            setEditingStudent(false);

        } catch (error) {
            console.error("Error:", error);
            setError("Failed to save student");
        }
    };

    // -----------------------------------
    // GET STUDENTS
    // -----------------------------------
    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8081/students"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch students");
                }

                const data = await response.json();

                setStudents(data);

            } catch (error) {
                console.error(error);
                setError("Failed to load students");

            } finally {
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    // -----------------------------------
    // UI
    // -----------------------------------
    return (
        <main className="student">

            <h1>Student Details</h1>

            {loading && <p>Loading students...</p>}

            {error && <p>{error}</p>}

            {/* Student Table */}
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Branch</th>
                        <th>Marks</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.studentId}>
                            <td>{student.studentId}</td>
                            <td>{student.studentName}</td>
                            <td>{student.branch}</td>
                            <td>{student.marks}</td>
                               <td>
    <button onClick={() => handleEdit(student)}>
        Edit
    </button>

    <button onClick={() => handleDelete(student.studentId)}>
        Delete
    </button>
</td>
                                
                        
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Add / Update Form */}
            <h2>
                {editingStudent
                    ? "Update Student"
                    : "Add Student"}
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="number"
                    placeholder="Student ID"
                    value={studentId}
                    onChange={(e) =>
                        setStudentId(e.target.value)
                    }
                />

                <input
                    type="text"
                    placeholder="Student Name"
                    value={studentName}
                    onChange={(e) =>
                        setStudentName(e.target.value)
                    }
                />

                <input
                    type="text"
                    placeholder="Branch"
                    value={branch}
                    onChange={(e) =>
                        setBranch(e.target.value)
                    }
                />

                <input
                    type="number"
                    placeholder="Marks"
                    value={marks}
                    onChange={(e) =>
                        setMarks(e.target.value)
                    }
                />

                <button type="submit">
                    {editingStudent
                        ? "Update Student"
                        : "Add Student"}
                </button>

            </form>

        </main>
    );
}

export default Student;