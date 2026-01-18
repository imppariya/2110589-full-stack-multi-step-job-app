import { useNavigate } from "react-router-dom";
import { useFormStore } from "../store/useFormStore";

const Step1 = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormStore();

  const canGoNext =
    formData.firstName.trim() &&
    formData.lastName.trim() &&
    formData.email.trim();

  const handleNext = () => {
    if (!canGoNext) return;
    navigate("/apply/step-2");
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Step 1: Personal Info</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">First Name</label>
          <input
            value={formData.firstName}
            onChange={(e) => updateFormData({ firstName: e.target.value })}
            className="w-full border rounded-lg px-3 py-2"
            placeholder="John"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Last Name</label>
          <input
            value={formData.lastName}
            onChange={(e) => updateFormData({ lastName: e.target.value })}
            className="w-full border rounded-lg px-3 py-2"
            placeholder="Doe"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm mb-1">Email</label>
        <input
          value={formData.email}
          onChange={(e) => updateFormData({ email: e.target.value })}
          className="w-full border rounded-lg px-3 py-2"
          placeholder="john@example.com"
          type="email"
        />
      </div>

      {!canGoNext && (
        <p className="text-sm text-red-600">
          กรุณากรอก First name, Last name และ Email ให้ครบก่อนกด Next
        </p>
      )}

      <div className="flex justify-end">
        <button
          onClick={handleNext}
          disabled={!canGoNext}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-50"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default Step1;
