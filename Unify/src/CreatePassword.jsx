import { useState } from "react";

function CreatePassword() {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!password || !confirmPassword) {
            setError("Dono fields bharna zaroori hai.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Password match nahi ho raha.");
            return;
        }

        // yahan API call daal dena naya password set karne ke liye
        console.log("Password updated successfully");
    };

    return (
        <>
        <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
            <form
                className="text-start p-5 shadow-lg rounded-4 bg-white border-0"
                style={{ maxWidth: "420px", width: "100%" }}
            >
                <div className="text-center mb-4">
                    <h3 className="fw-bold text-dark mb-1">Create New Password</h3>
                    <p className="text-muted small">Set a new password for your account</p>
                </div>

                {error && <div className="alert alert-danger py-1 small">{error}</div>}

                <div className="mb-3">
                    <label className="form-label fw-semibold small text-secondary">Password</label>
                    <input
                        type="password"
                        className="form-control py-2"
                        placeholder="Enter new password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold small text-secondary">Confirm Password</label>
                    <input
                        type="password"
                        className="form-control py-2"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                </div>

                <input
                    type="submit"
                    value="Update Password"
                    onClick={handleSubmit}
                    className="btn btn-primary w-100 py-2 fw-semibold"
                />
            </form>
        </div>
        </>
    );
}

export default CreatePassword;