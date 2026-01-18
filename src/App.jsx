import { Routes, Route, Navigate } from "react-router-dom";
import FormLayout from "./layouts/FormLayouts";
import Step1 from "./pages/Step1";
import Step2 from "./pages/Step2";
import Review from "./pages/Review";

export default function App() {
  return (
    <Routes>
      {/* optional: ให้เข้า / แล้วเด้งไป apply */}
      <Route path="/" element={<Navigate to="/apply/step-1" replace />} />

      <Route path="/apply" element={<FormLayout />}>
        <Route path="step-1" element={<Step1 />} />
        <Route path="step-2" element={<Step2 />} />
        <Route path="review" element={<Review />} />
      </Route>

      {/* fallback */}
      <Route path="*" element={<Navigate to="/apply/step-1" replace />} />
    </Routes>
  );
}
