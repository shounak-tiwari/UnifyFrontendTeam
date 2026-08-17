import { useState } from "react";
import CreatePassword from "./CreatePassword";

function VerifyOTP() {
    const [currentActivate, setCurrentActivate] = useState("#otp");

    // Navigate to Create Password
    if (currentActivate === "#create") {
        return <CreatePassword />;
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
                    setCurrentActivate("#create");
                }}
            >
                {/* Header */}
                <div className="text-center mb-4">
                    <h3 className="fw-bold text-dark mb-1">
                        Verify OTP
                    </h3>

                    <p className="text-muted small">
                        Enter the OTP sent to your email
                    </p>
                </div>

                {/* OTP */}
                <div className="mb-4">
                    <label
                        htmlFor="otp"
                        className="form-label fw-semibold small text-secondary"
                    >
                        OTP
                    </label>

                    <input
                        id="otp"
                        type="text"
                        name="otp"
                        className="form-control py-2"
                        placeholder="Enter OTP"
                        maxLength={6}
                        inputMode="numeric"
                        required
                    />
                </div>

                {/* Verify OTP */}
                <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold"
                >
                    Verify OTP
                </button>
            </form>
        </div>
    );
}

export default VerifyOTP;