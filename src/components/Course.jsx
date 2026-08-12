import { useEffect, useState } from "react";
import "./Course.css";

function Course() {

    // Course list
    const [courses, setCourses] = useState([]);

    // Loading and error
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Form values
    const [courseId, setCourseId] = useState("");
    const [courseName, setCourseName] = useState("");
    const [trainerName, setTrainerName] = useState("");
    const [duration, setDuration] = useState("");


    // delete 
    const handleDelete = async (id) => {
    try {
        const response = await fetch(
            `http://localhost:8081/courses/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to delete course");
        }

        console.log("Course deleted:", id);

        setCourses((prevCourses) =>
            prevCourses.filter(
                (course) => course.courseId !== id
            )
        );

    } catch (error) {
        console.error("Error deleting course:", error);
    }
};

    // false = Add mode
    // true = Update mode
    const [editingCourse, setEditingCourse] = useState(false);


    // -----------------------------------
    // EDIT COURSE
    // -----------------------------------
    const handleEdit = (course) => {

        setCourseId(course.courseId);
        setCourseName(course.courseName);
        setTrainerName(course.trainerName);
        setDuration(course.duration);

        setEditingCourse(true);
    };


    // -----------------------------------
    // ADD / UPDATE COURSE
    // -----------------------------------
    const handleSubmit = async (e) => {

        e.preventDefault();

        const course = {
            courseId: courseId,
            courseName: courseName,
            trainerName: trainerName,
            duration: duration
        };

        console.log("editingCourse =", editingCourse);
        console.log("Sending course =", course);

        try {

            const response = await fetch(
                "http://localhost:8081/courses",
                {
                    method: editingCourse ? "PUT" : "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(course)
                }
            );

            if (!response.ok) {
                throw new Error("Request failed");
            }

            const data = await response.json();

            console.log(
                editingCourse
                    ? "Course updated:"
                    : "Course added:",
                data
            );


            // UPDATE existing course
            if (editingCourse) {

                setCourses((prevCourses) =>
                    prevCourses.map((c) =>
                        c.courseId === data.courseId
                            ? data
                            : c
                    )
                );

            }

            // ADD new course
            else {

                setCourses((prevCourses) => [
                    ...prevCourses,
                    data
                ]);

            }


            // Clear form
            setCourseId("");
            setCourseName("");
            setTrainerName("");
            setDuration("");

            // Return to Add mode
            setEditingCourse(false);

        } catch (error) {

            console.error("Error:", error);

            setError("Failed to save course");
        }
    };


    // -----------------------------------
    // GET COURSES
    // -----------------------------------
    useEffect(() => {

        const fetchCourses = async () => {

            try {

                const response = await fetch(
                    "http://localhost:8081/courses"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch courses");
                }

                const data = await response.json();

                console.log("Courses:", data);

                setCourses(data);

            } catch (error) {

                console.error(error);

                setError("Failed to load courses");

            } finally {

                setLoading(false);

            }
        };

        fetchCourses();

    }, []);


    // -----------------------------------
    // UI
    // -----------------------------------
    return (

        <main className="course">

            <h1>Course Details</h1>


            {/* Loading */}
            {loading && (
                <p>Loading courses...</p>
            )}


            {/* Error */}
            {error && (
                <p>{error}</p>
            )}


            {/* COURSE TABLE */}
            <table>

                <thead>

                    <tr>

                        <th>Course ID</th>

                        <th>Course Name</th>

                        <th>Trainer Name</th>

                        <th>Duration</th>

                        <th>Action</th>

                    </tr>

                </thead>


                <tbody>

                    {courses.map((course) => (

                        <tr key={course.courseId}>

                            <td>
                                {course.courseId}
                            </td>

                            <td>
                                {course.courseName}
                            </td>

                            <td>
                                {course.trainerName}
                            </td>

                            <td>
                                {course.duration}
                            </td>

                            <td>

                                <button
                                    onClick={() =>
                                        handleEdit(course)
                                    }
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() =>
                                        handleDelete(course.courseId)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>


            {/* ADD / UPDATE FORM */}

            <h2>

                {editingCourse
                    ? "Update Course"
                    : "Add Course"}

            </h2>


            <form onSubmit={handleSubmit}>


                <input
                    type="text"
                    placeholder="Course ID"
                    value={courseId}
                    onChange={(e) =>
                        setCourseId(e.target.value)
                    }
                />


                <input
                    type="text"
                    placeholder="Course Name"
                    value={courseName}
                    onChange={(e) =>
                        setCourseName(e.target.value)
                    }
                />


                <input
                    type="text"
                    placeholder="Trainer Name"
                    value={trainerName}
                    onChange={(e) =>
                        setTrainerName(e.target.value)
                    }
                />


                <input
                    type="text"
                    placeholder="Duration"
                    value={duration}
                    onChange={(e) =>
                        setDuration(e.target.value)
                    }
                />


                <button type="submit">

                    {editingCourse
                        ? "Update Course"
                        : "Add Course"}

                </button>


            </form>

        </main>
    );
}

export default Course;