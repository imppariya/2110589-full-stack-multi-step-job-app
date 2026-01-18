import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/useFormStore";

const Review = () => {
  const navigate = useNavigate();
  const { formData, resetForm } = useFormStore();

  const handleSubmit = () => {
    alert("✅ Submitted successfully!");
    resetForm();
    navigate("/apply/step-1");
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Review</h3>

      <div className="border rounded-lg p-4 space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600">First Name</span>
          <span className="font-medium">{formData.firstName || "-"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Last Name</span>
          <span className="font-medium">{formData.lastName || "-"}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Email</span>
          <span className="font-medium">{formData.email || "-"}</span>
        </div>

        <hr />

        <div>
          <div className="text-gray-600 text-sm mb-1">Experience</div>
          <div className="whitespace-pre-wrap">
            {formData.experience || "-"}
          </div>
        </div>

        <div>
          <div className="text-gray-600 text-sm mb-1">Skills</div>
          <div>{formData.skills || "-"}</div>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => navigate("/apply/step-2")}
          className="px-4 py-2 rounded-lg border"
        >
          ← Back
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 rounded-lg bg-green-600 text-white"
        >
          Confirm & Submit
        </button>
      </div>
    </div>
  );
};

export default Review;
