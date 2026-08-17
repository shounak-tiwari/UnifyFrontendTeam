import { useState } from "react";
import VerifyOTP from "./VerifyOTP";


function Signup() {
    const [activeHref ,setActiveHref] =useState("")
      // Go to OTP verification page
    if (activeHref === "#otp") {
        return <VerifyOTP />;
    }

  return (
    <>
      <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
        <form
          className="text-start p-5 shadow-lg rounded-4 bg-white border-0"
          style={{
            maxWidth: "420px",
            width: "100%",
          }}
        >
          <div className="mb-3">
            <label className="form-label fw-semibold small text-secondary">
              Email
            </label>
            <input
              type="text"
              name="username"
              className="form-control py-2"
              placeholder="Enter your Email"
            />

            <label className="form-label fw-semibold small text-secondary">
              fullname
            </label>
            <input
              type="text"
              name="username"
              className="form-control py-2"
              placeholder="Enter your fullname"
            />
            <input type="submit" onClick={()=>setActiveHref("#otp")} className="my-2 btn btn-outline-primary w-100" value={"get otp"} />
          </div>
        </form>
      </div>
    </>
  );
}
export default Signup;
