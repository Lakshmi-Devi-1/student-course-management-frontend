import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

    const [studentCount, setStudentCount] = useState(0);
    const [courseCount, setCourseCount] = useState(0);
    const [enrollmentCount, setEnrollmentCount] = useState(0);

    useEffect(() => {

        const fetchCounts = async () => {

            try {

                const studentResponse = await fetch(
                    "http://localhost:8081/students"
                );

                const students =
                    await studentResponse.json();

                setStudentCount(students.length);


                const courseResponse = await fetch(
                    "http://localhost:8081/courses"
                );

                const courses =
                    await courseResponse.json();

                setCourseCount(courses.length);


                const enrollmentResponse = await fetch(
                    "http://localhost:8081/enrollments"
                );

                const enrollments =
                    await enrollmentResponse.json();

                setEnrollmentCount(enrollments.length);

            } catch (error) {

                console.error(
                    "Error loading dashboard:",
                    error
                );

            }
        };

        fetchCounts();

    }, []);

    return (

        <main className="home">

            <h1>
                Welcome to Student-Course-Management system
            </h1>

            <p>
                Manage students, courses and enrollments
                efficiently from one application.
            </p>


            <div className="dashboard-cards">

                <div className="card">

                    <h2>
                        {studentCount}
                    </h2>

                    <p>
                        Students
                    </p>

                    <Link to="/students">
                        View Students
                    </Link>

                </div>


                <div className="card">

                    <h2>
                        {courseCount}
                    </h2>

                    <p>
                        Courses
                    </p>

                    <Link to="/courses">
                        View Courses
                    </Link>

                </div>


                <div className="card">

                    <h2>
                        {enrollmentCount}
                    </h2>

                    <p>
                        Enrollments
                    </p>

                    <Link to="/enrollments">
                        View Enrollments
                    </Link>

                </div>

            </div>

        </main>
    );
}

export default Home;