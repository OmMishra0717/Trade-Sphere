import React, { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {
  const [fullName, setFullName] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    if (fullName) {
      window.location.href = `http://localhost:3001/?username=${encodeURIComponent(fullName)}`;
    } else {
      window.location.href = "http://localhost:3001/";
    }
  };

  return (
    <div className="container mt-5 mb-5 p-5">
      <div className="row text-center">
        <h1 className="mb-4">Create your account</h1>
        <p className="text-muted mb-4">
          Join 1.3+ crore investors who trust us with their money.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm p-4 border-0">
            <form onSubmit={handleSignup}>
              <div className="mb-3">
                <label className="form-label text-muted">Full Name</label>
                <input 
                  type="text" 
                  className="form-control p-2" 
                  required 
                  placeholder="Enter your full name" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label text-muted">Email address</label>
                <input type="email" className="form-control p-2" required placeholder="name@example.com" />
              </div>

              <div className="mb-4">
                <label className="form-label text-muted">Mobile Number</label>
                <div className="input-group">
                  <span className="input-group-text bg-white">+91</span>
                  <input type="tel" className="form-control p-2" required placeholder="10-digit mobile number" pattern="[0-9]{10}" />
                </div>
                <div className="form-text mt-2 text-muted" style={{ fontSize: "12px" }}>
                  You will receive an OTP on your number
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-100 p-2 fs-5">
                Continue
              </button>
              
              <div className="text-center mt-4">
                <Link to="/" className="text-decoration-none">
                  Want to open an NRI account?
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
      
      <div className="row text-center mt-5">
        <p className="text-muted" style={{ fontSize: "12px" }}>
          By proceeding, you agree to the TradeSphere terms & conditions and privacy policy.
        </p>
      </div>
    </div>
  );
}

export default Signup;
