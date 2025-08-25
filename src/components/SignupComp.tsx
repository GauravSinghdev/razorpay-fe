import { useState } from "react";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios";

interface SignupComp {
  setIsLogin: React.Dispatch<React.SetStateAction<boolean>>;
}

const SignupComp = ({ setIsLogin }: SignupComp) => {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState<string>("");
  const handleForm = async (e: React.FormEvent<HTMLElement>) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      if (!email) {
        toast.error("Enter the email first");
        return;
      }

      const payload = {
        email,
      };

      const res = await axiosInstance.post("/auth/initiate_signin", payload);

      if (res.data) {
        toast.success("Check your email for the otp");

        setIsLoading(false);
        setTimeout(() => {
          setIsLogin(true);
        }, 100);
      } else {
        toast.error("Something went wrong.");
      }
    } catch (error: any) {
      toast.error(error);
    } finally {
      setEmail("");
      setIsLoading(false);
    }
  };
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <form onSubmit={handleForm} className="p-2 w-full max-w-md space-y-2">
        <div className="space-y-2 flex flex-col">
          <label htmlFor="email" className="text-lg">
            Email
          </label>
          <input
            type="email"
            placeholder="enter your email . . . "
            className="border p-2 rounded focus:outline-none"
            value={email}
            autoComplete="off"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="border rounded p-1 w-full bg-blue-500 text-white"
        >
          {!isLoading ? "Get OTP" : "Sending"}
        </button>
      </form>
    </div>
  );
};

export default SignupComp;
