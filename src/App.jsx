import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Notices from "./pages/Notices";
import Events from "./pages/Events";
import Programs from "./pages/Programs";
import ProgramDetails from "./pages/ProgramDetails";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Enrollment from "./pages/Enrollment";
import EnrollmentSuccess from "./pages/EnrollmentSuccess";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    // reducedMotion="user": animations are toned down for visitors who prefer reduced motion.
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/events" element={<Events />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programs/:id" element={<ProgramDetails />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/courses/:id/enroll" element={<Enrollment />} />
            <Route path="/enrollment-success" element={<EnrollmentSuccess />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
