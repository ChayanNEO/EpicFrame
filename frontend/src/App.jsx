import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import SignUp from "./components/Signup";
import Login from "./components/Login";
import BirthdayPage from "./Services.Page/Birthday.Page";
import AnniversaryPage from "./Services.Page/Anniversary.Page";
import VirtualPage from "./Services.Page/Virtual.Page";
import CampingPage from "./Services.Page/Camping.Page";
import HybridPage from "./Services.Page/Hybrid.Page";
import WeddingPage from "./Services.Page/Wedding.Page";
import Admin from "./Admin.Page/Admin";
import User from "./Admin.Page/User";
import UserView from "./Admin.Page/User.view";
import Organizer from "./Organizer.Page/Organizer";
import Sponsor from "./Sponsor.Page/Sponsor";
import BookingForm from "./Book Page/BookingForm";
import Chatbox from "./components/Chatbox.jsx";
import ProtectedRoute from "./components/ProtectedRoute";
import MyRegistrations from "./components/MyRegistrations";
import Inbox from "./components/Inbox";

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Signup" element={<SignUp />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/BirthdayPage" element={<BirthdayPage />} />
          <Route path="/AnniversaryPage" element={<AnniversaryPage />} />
          <Route path="/VirtualPage" element={<VirtualPage />} />
          <Route path="/CampingPage" element={<CampingPage />} />
          <Route path="/HybridPage" element={<HybridPage />} />
          <Route path="/WeddingPage" element={<WeddingPage />} />
          <Route
            path="/Admin"
            element={
              <ProtectedRoute roles={["admin"]}>
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route path="/User" element={<User />} />
          <Route path="/UserView" element={<UserView />} />
          <Route
            path="/Organizer"
            element={
              <ProtectedRoute roles={["organizer", "admin"]}>
                <Organizer />
              </ProtectedRoute>
            }
          />
          <Route
            path="/BookingForm"
            element={
              <ProtectedRoute>
                <BookingForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/MyBookings"
            element={
              <ProtectedRoute>
                <MyRegistrations />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Sponsor"
            element={
              <ProtectedRoute roles={["sponsor"]}>
                <Sponsor />
              </ProtectedRoute>
            }
          />
          <Route
            path="/Inbox"
            element={
              <ProtectedRoute>
                <Inbox />
              </ProtectedRoute>
            }
          />
        </Routes>

        {/* Chatbot visible on all pages */}
        <Chatbox />
      </Router>
    </>
  );
};

export default App;
