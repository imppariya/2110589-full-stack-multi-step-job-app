import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/useFormStore";

const Step2 = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormStore();

  // Simple Guard: ถ้ายังไม่มี email ให้เด้งกลับ step-1
  useEffect(() => {
    if (!formData.email.trim()) {
      navigate("/apply/step-1", { replace: true });
    }
  }, [formData.email, navigate]);

  const handleNext = () => {
    navigate("/apply/review");
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Step 2: Experience</h3>

      <div>
        <label className="block text-sm mb-1">Experience</label>
        <textarea
          value={formData.experience}
          onChange={(e) => updateFormData({ experience: e.target.value })}
          className="w-full border rounded-lg px-3 py-2 min-h-[120px]"
          placeholder="Tell us about your experience..."
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Skills</label>
        <input
          value={formData.skills}
          onChange={(e) => updateFormData({ skills: e.target.value })}
          className="w-full border rounded-lg px-3 py-2"
          placeholder="React, Node.js, SQL..."
        />
        <p className="text-xs text-gray-500 mt-1">
          ใส่เป็นคำคั่นด้วย comma ได้ เช่น React, Git, Docker
        </p>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => navigate("/apply/step-1")}
          className="px-4 py-2 rounded-lg border"
        >
          ← Back
        </button>
        <button
          onClick={handleNext}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default Step2;
