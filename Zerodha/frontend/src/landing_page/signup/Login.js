import React, { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [fullName, setFullName] = useState("");

  const handleLogin = (e) => {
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
        <h1 className="mb-4">Login to TradeSphere</h1>
        <p className="text-muted mb-4">
          Welcome back! Enter your details to access your dashboard.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm p-4 border-0">
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label text-muted">Username / Full Name</label>
                <input 
                  type="text" 
                  className="form-control p-2" 
                  required 
                  placeholder="Enter your username" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
              
              <div className="mb-4">
                <label className="form-label text-muted">Password</label>
                <input type="password" className="form-control p-2" required placeholder="Enter your password" />
              </div>

              <button type="submit" className="btn btn-primary w-100 p-2 fs-5">
                Login
              </button>
              
              <div className="text-center mt-4">
                <Link to="/signup" className="text-decoration-none">
                  Don't have an account? Sign up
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

export default Login;
