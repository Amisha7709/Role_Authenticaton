import './App.css'
import LoginPage from './loginPage'
import './index.css'
import DoctorPage from './role/DoctorPage'
import PatientPage from './role/PatientPage'
import StaffPage from './role/StaffPage'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/doctor" element={<DoctorPage />} />
        <Route path="/patient" element={<PatientPage />} />
        <Route path="/staff" element={<StaffPage />} />
      </Routes>
    </Router>
  )

}

export default App
