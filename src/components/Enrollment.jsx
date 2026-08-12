import { useEffect, useState } from "react";
import "./Enrollment.css";

function Enrollment() {

    // -----------------------------------
    // ENROLLMENT LIST
    // -----------------------------------

    const [enrollments, setEnrollments] = useState([]);

    // -----------------------------------
    // STUDENT AND COURSE LISTS
    // -----------------------------------

    const [studentList, setStudentList] = useState([]);
    const [courseList, setCourseList] = useState([]);

    // -----------------------------------
    // LOADING / ERROR
    // -----------------------------------

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // -----------------------------------
    // FORM VALUES
    // -----------------------------------

    const [enrollmentId, setEnrollmentId] = useState("");
    const [studentId, setStudentId] = useState("");
    const [courseId, setCourseId] = useState("");

    // false = Add
    // true = Update
    const [editingEnrollment, setEditingEnrollment] = useState(false);


    // -----------------------------------
    // GET ENROLLMENTS
    // -----------------------------------

    useEffect(() => {

        const fetchEnrollments = async () => {

            try {

                const response = await fetch(
                    "http://localhost:8081/enrollments"
                );

                if (!response.ok) {
                    throw new Error(
                        "Failed to fetch enrollments"
                    );
                }

                const data = await response.json();

                console.log("Enrollments:", data);

                setEnrollments(data);

            } catch (error) {

                console.error(error);

                setError(
                    "Failed to load enrollments"
                );

            } finally {

                setLoading(false);

            }
        };

        fetchEnrollments();

    }, []);


    // -----------------------------------
    // GET STUDENTS AND COURSES
    // -----------------------------------

    useEffect(() => {

        const fetchData = async () => {

            try {

                // Get students
                const studentResponse = await fetch(
                    "http://localhost:8081/students"
                );

                if (!studentResponse.ok) {
                    throw new Error(
                        "Failed to fetch students"
                    );
                }

                const students =
                    await studentResponse.json();

                setStudentList(students);


                // Get courses
                const courseResponse = await fetch(
                    "http://localhost:8081/courses"
                );

                if (!courseResponse.ok) {
                    throw new Error(
                        "Failed to fetch courses"
                    );
                }

                const courses =
                    await courseResponse.json();

                setCourseList(courses);

            } catch (error) {

                console.error(
                    "Error loading students/courses:",
                    error
                );

                setError(
                    "Failed to load students or courses"
                );
            }
        };

        fetchData();

    }, []);


    // -----------------------------------
    // EDIT ENROLLMENT
    // -----------------------------------

    const handleEdit = (enrollment) => {

        console.log(
            "EDIT ENROLLMENT:",
            enrollment
        );

        setEnrollmentId(
            enrollment.enrollmentId
        );

        setStudentId(
            enrollment.studentId
        );

        setCourseId(
            enrollment.courseId
        );

        setEditingEnrollment(true);
    };


    // -----------------------------------
    // DELETE ENROLLMENT
    // -----------------------------------

    const handleDelete = async (id) => {

        try {

            const response = await fetch(
                `http://localhost:8081/enrollments/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error(
                    "Failed to delete enrollment"
                );
            }

            console.log(
                "Enrollment deleted:",
                id
            );

            setEnrollments(
                (prevEnrollments) =>
                    prevEnrollments.filter(
                        (enrollment) =>
                            enrollment.enrollmentId !== id
                    )
            );

        } catch (error) {

            console.error(
                "Error deleting enrollment:",
                error
            );
        }
    };


    // -----------------------------------
    // ADD / UPDATE ENROLLMENT
    // -----------------------------------

    const handleSubmit = async (e) => {

        e.preventDefault();

        // Validate
        if (!enrollmentId || !studentId || !courseId) {

            setError(
                "Please select Enrollment ID, Student and Course"
            );

            return;
        }

        // Enrollment entity contains:
        //
        // Student student;
        // Course course;
        //
        // Therefore send nested objects.

        const enrollment = {

            enrollmentId: Number(enrollmentId),

            student: {
                studentId: Number(studentId)
            },

            course: {
                courseId: Number(courseId)
            }
        };

        console.log(
            "editingEnrollment =",
            editingEnrollment
        );

        console.log(
            "Sending enrollment:",
            enrollment
        );


        try {

            const response = await fetch(
                "http://localhost:8081/enrollments",
                {
                    method: editingEnrollment
                        ? "PUT"
                        : "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(enrollment)
                }
            );

            if (!response.ok) {

                throw new Error(
                    "Failed to save enrollment"
                );
            }


            const data =
                await response.json();


            console.log(
                editingEnrollment
                    ? "Enrollment updated:"
                    : "Enrollment added:",
                data
            );


            // -----------------------------------
            // UPDATE
            // -----------------------------------

            if (editingEnrollment) {

                setEnrollments(
                    (prevEnrollments) =>
                        prevEnrollments.map(
                            (e) =>
                                e.enrollmentId ===
                                data.enrollmentId
                                    ? data
                                    : e
                        )
                );

            }

            // -----------------------------------
            // ADD
            // -----------------------------------

            else {

                setEnrollments(
                    (prevEnrollments) => [
                        ...prevEnrollments,
                        data
                    ]
                );

            }


            // -----------------------------------
            // CLEAR FORM
            // -----------------------------------

            setEnrollmentId("");
            setStudentId("");
            setCourseId("");

            setEditingEnrollment(false);

            setError("");

        } catch (error) {

            console.error(
                "Error:",
                error
            );

            setError(
                "Failed to save enrollment"
            );
        }
    };


    // -----------------------------------
    // UI
    // -----------------------------------

    return (

        <main className="enrollment">

            <h1>
                Enrollment Details
            </h1>


            {/* Loading */}

            {loading && (
                <p>
                    Loading enrollments...
                </p>
            )}


            {/* Error */}

            {error && (
                <p>
                    {error}
                </p>
            )}


            {/* -----------------------------------
                ENROLLMENT TABLE
            ----------------------------------- */}

            <table>

                <thead>

                    <tr>

                        <th>
                            Enrollment ID
                        </th>

                        <th>
                            Student ID
                        </th>

                        <th>
                            Student Name
                        </th>

                        <th>
                            Course ID
                        </th>

                        <th>
                            Course Name
                        </th>

                        <th>
                            Action
                        </th>

                    </tr>

                </thead>


                <tbody>

                    {enrollments.map(
                        (enrollment) => (

                            <tr
                                key={
                                    enrollment.enrollmentId
                                }
                            >

                                <td>
                                    {
                                        enrollment.enrollmentId
                                    }
                                </td>

                                <td>
                                    {
                                        enrollment.studentId
                                    }
                                </td>

                                <td>
                                    {
                                        enrollment.studentName
                                    }
                                </td>

                                <td>
                                    {
                                        enrollment.courseId
                                    }
                                </td>

                                <td>
                                    {
                                        enrollment.courseName
                                    }
                                </td>

                                <td>

                                    <button
                                        onClick={() =>
                                            handleEdit(
                                                enrollment
                                            )
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() =>
                                            handleDelete(
                                                enrollment.enrollmentId
                                            )
                                        }
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        )
                    )}

                </tbody>

            </table>


            {/* -----------------------------------
                ADD / UPDATE FORM
            ----------------------------------- */}

            <h2>

                {editingEnrollment
                    ? "Update Enrollment"
                    : "Add Enrollment"}

            </h2>


            <form
                onSubmit={handleSubmit}
            >

                {/* Enrollment ID */}

                <input
                    type="number"
                    placeholder="Enrollment ID"
                    value={enrollmentId}
                    onChange={(e) =>
                        setEnrollmentId(
                            e.target.value
                        )
                    }
                />


                {/* Student Dropdown */}

                <select
                    value={studentId}
                    onChange={(e) =>
                        setStudentId(
                            e.target.value
                        )
                    }
                >

                    <option value="">
                        Select Student
                    </option>

                    {studentList.map(
                        (student) => (

                            <option
                                key={student.studentId}
                                value={student.studentId}
                            >
                                {student.studentName}
                                {" - "}
                                {student.studentId}
                            </option>

                        )
                    )}

                </select>


                {/* Course Dropdown */}

                <select
                    value={courseId}
                    onChange={(e) =>
                        setCourseId(
                            e.target.value
                        )
                    }
                >

                    <option value="">
                        Select Course
                    </option>

                    {courseList.map(
                        (course) => (

                            <option
                                key={course.courseId}
                                value={course.courseId}
                            >
                                {course.courseName}
                                {" - "}
                                {course.courseId}
                            </option>

                        )
                    )}

                </select>


                {/* Submit Button */}

                <button type="submit">

                    {editingEnrollment
                        ? "Update Enrollment"
                        : "Add Enrollment"}

                </button>

            </form>

        </main>
    );
}

export default Enrollment;