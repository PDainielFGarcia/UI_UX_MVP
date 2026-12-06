import { Routes, Route, Navigate } from "react-router-dom";
import { EnrollmentProvider } from "./hooks/useEnrollment";
import Layout from "./components/Layout";
import Enrollment from "./pages/Enrollment";
import Placeholder from "./pages/Placeholder";

export default function App() {
  return (
    <EnrollmentProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/enrollment" replace />} />
          <Route path="/enrollment/*" element={<Enrollment />} />
          <Route path="/home" element={<Placeholder title="Home" />} />
          <Route path="/schedule" element={<Placeholder title="My Schedule" />} />
          <Route path="/attendance" element={<Placeholder title="Attendance" />} />
          <Route path="/soa" element={<Placeholder title="Statement of Accounts" />} />
          <Route path="/grades" element={<Placeholder title="Grades" />} />
          <Route path="/eval" element={<Placeholder title="Evaluation of Faculty" />} />
          <Route path="/tor" element={<Placeholder title="Transcript of Records" />} />
          <Route path="/checklist" element={<Placeholder title="Curriculum Checklist" />} />
          <Route path="/medical" element={<Placeholder title="Medical Record" />} />
          <Route path="/personal" element={<Placeholder title="Personal Details" />} />
          <Route path="/journal" element={<Placeholder title="Journal / Periodical" />} />
          <Route path="/downloadables" element={<Placeholder title="Downloadables / About iSLU" />} />
          <Route path="*" element={<Navigate to="/enrollment" replace />} />
        </Routes>
      </Layout>
    </EnrollmentProvider>
  );
}
