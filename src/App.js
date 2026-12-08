import "bootstrap/dist/css/bootstrap.min.css";
import React, { useEffect, useState } from "react";
import "./App.css";
import { About } from "./pages/About/About";
import JsonData from "./data/data.json";

import { Route, Routes } from "react-router-dom";

import Batches from "./pages/Batches/Batches";
import Directions from "./pages/Directions/Directions";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home/Home";
import InterviewQuestions from "./pages/InterviewQuestions/InterviewQuestions";
import NavBar from "./components/layout/NavBar";
import { Register } from "./pages/Register/Register";
import Software from "./pages/Software/Software";
import Testimonials from "./pages/Testimonials/Testimonials";
import { Feedback } from "./pages/Feedback/Feedback";
import VerifyCertificate from "./pages/VerifyCertificate/VerifyCertificate";
import Course from "./pages/Course/Course";
import CallBackModal from "./components/modals/CallBackModal";
import { startHealthMonitor } from "./utils/startHealthMonitor";

const App = () => {
  const [data, setData] = useState({});
  const [showCallBackModal, setShowCallBackModal] = useState(false);

  useEffect(() => {
    setData(JsonData);
    startHealthMonitor();
  }, []);

  return (
    <div className="app-container">
      <NavBar />

      <div className="main-content">
        <Routes>
          <Route path="/about" element={<About value={data} />} />
          <Route path="/" element={<Home value={data} />} />
          <Route path="/softwares" element={<Software />} />
          <Route path="/batches" element={<Batches />} />
          <Route path="/directions" element={<Directions />} />
          <Route path="/reviews" element={<Testimonials />} />
          <Route path="/InterviewQuestions" element={<InterviewQuestions />} />
          <Route path="/register" element={<Register />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route
            path="/verifycertificate/:uniqueId/:certificateType"
            element={<VerifyCertificate />}
          />
          <Route path="/courses" element={<Course />} />
        </Routes>
      </div>

      <CallBackModal
        show={showCallBackModal}
        onClose={() => setShowCallBackModal(false)}
      />

      <Footer />
    </div>
  );
};

export default App;
