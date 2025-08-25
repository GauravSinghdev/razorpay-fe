import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../lib/axios";

interface loginCompProp {
  setIsLogin: React.Dispatch<React.SetStateAction<boolean>>;
}

const LoginComp = ({ setIsLogin }: loginCompProp) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [otp, setOtp] = useState<string>("");
  const handleForm = async (e: React.FormEvent<HTMLElement>) => {
    e.preventDefault();

    try {
      setIsLoading(true);
      if (!email) {
        toast.error("Enter the email first");
        return;
      }

      if (!otp) {
        toast.error("Invalid OTP");
      }

      const payload = {
        email,
        otp: parseInt(otp),
      };

      const res = await axiosInstance.post(
        "/auth/signin",
        payload
      );

      if (res.data) {
        toast.success("User Logged In");
        localStorage.setItem("otpJWToken", res.data.token);
        setIsLoading(false);
        setIsLogin(true);
        navigate("/");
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
    <div className="h-screen flex flex-col items-center justify-center space-y-2">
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
        <div className="space-y-2 flex flex-col">
          <label htmlFor="otp" className="text-lg">
            OTP
          </label>
          <input
            type="text"
            placeholder="enter the OTP . . . "
            className="border p-2 rounded focus:outline-none"
            value={otp}
            autoComplete="off"
            onChange={(e) => setOtp(e.target.value)}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="border rounded p-1 w-full bg-blue-500 text-white"
        >
          {isLoading ? "Sending" : "Send Otp"}
        </button>
      </form>
    </div>
  );
};

export default LoginComp;
