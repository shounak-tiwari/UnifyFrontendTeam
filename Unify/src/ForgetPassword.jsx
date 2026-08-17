import { useState } from "react";
import VerifyOTP from "./VerifyOTP";

function ForgetPassword() {
    const [currentActivate, setCurrentActivate] = useState("#forget");

    // Go to OTP verification page
    if (currentActivate === "#otp") {
        return <VerifyOTP />;
    }

    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <form
                className="text-start p-5 shadow-lg rounded-4 bg-white border-0"
                style={{
                    maxWidth: "420px",
                    width: "100%",
                }}
                onSubmit={(e) => {
                    e.preventDefault();
                    setCurrentActivate("#otp");
                }}
            >
                {/* Heading */}
                <div className="text-center mb-4">
                    <h3 className="fw-bold text-dark mb-1">
                        Forgot Password
                    </h3>

                    <p className="text-muted small">
                        Enter your email to receive an OTP
                    </p>
                </div>

                {/* Email Input */}
                <div className="mb-4">
                    <label
                        htmlFor="email"
                        className="form-label fw-semibold small text-secondary"
                    >
                        Email
                    </label>

                    <input
                        id="email"
                        type="email"
                        name="email"
                        className="form-control py-2"
                        placeholder="Enter your email"
                        required
                    />
                </div>

                {/* Send OTP Button */}
                <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold"
                >
                    Send OTP
                </button>
            </form>
        </div>
    );
}

export default ForgetPassword;