// Update the import path below if RegisterForm is located elsewhere, for example:
// Update the import path below to the correct location of RegisterForm
// Example: import RegisterForm from "../../components/RegisterForm";
import RegisterForm from "@/components/registration";

export default function RegisterPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Seller Registration</h2>
        <RegisterForm />
      </div>
    </div>
  );
}
