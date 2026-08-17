import { useState } from "react";
import ForgetPassword from "./ForgetPassword";
import Signup from "./Signup";

function Login() {
    const [currentActivate, setCurrentActivate] = useState("#login");

    // Show Forgot Password
    if (currentActivate === "#forget") {
        return <ForgetPassword />;
    }

    // Show Signup
    if (currentActivate === "#signup") {
        return <Signup />;
    }

    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <form
                className="text-start p-5 shadow-lg rounded-4 bg-white border-0"
                style={{
                    maxWidth: "420px",
                    width: "100%",
                }}
            >
                {/* Logo / Heading */}
                <div className="text-center mb-4">
                    <h3 className="fw-bold text-dark mb-1">
                        Unify..
                        <br />

                        <small style={{ fontSize: "15px" }}>
                            by Universal Informatics
                        </small>
                    </h3>

                    <p className="text-muted small">
                        Please login to your account
                    </p>
                </div>

                {/* Username */}
                <div className="mb-3">
                    <label
                        htmlFor="username"
                        className="form-label fw-semibold small text-secondary"
                    >
                        Username
                    </label>

                    <input
                        id="username"
                        type="text"
                        name="username"
                        className="form-control py-2"
                        placeholder="Enter your username"
                        required
                    />
                </div>

                {/* Password */}
                <div className="mb-3">
                    <label
                        htmlFor="password"
                        className="form-label fw-semibold small text-secondary"
                    >
                        Password
                    </label>

                    <input
                        id="password"
                        type="password"
                        name="password"
                        className="form-control py-2"
                        placeholder="Enter your password"
                        required
                    />
                </div>

                {/* Forgot Password */}
                <div className="d-flex justify-content-end mb-4">
                    <button
                        type="button"
                        onClick={() => setCurrentActivate("#forget")}
                        className="btn btn-link p-0 text-decoration-none small text-primary"
                    >
                        Forgot password?
                    </button>
                </div>

                {/* Login Button */}
                <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold"
                >
                    Login
                </button>

                {/* Create Account */}
                <p className="text-center text-muted small mt-4 mb-0">
                    Don't have an account?{" "}

                    <button
                        type="button"
                        onClick={() => setCurrentActivate("#signup")}
                        className="btn btn-link p-0 text-decoration-none fw-semibold text-primary"
                    >
                        Create a new account
                    </button>
                </p>
            </form>
        </div>
    );
}

export default Login;