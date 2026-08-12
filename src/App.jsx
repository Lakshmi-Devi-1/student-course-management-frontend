import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Student from "./components/Student";
import Course from "./components/Course";
import Enrollment from "./components/Enrollment";

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/students" element={<Student />} />

                <Route path="/courses" element={<Course />} />

                <Route path="/enrollments" element={<Enrollment />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;


