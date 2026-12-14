import React from 'react'
import { Link } from 'react-router-dom'

function errorpage() {
  return (
    <div
      style={{
        minHeight: "80vh",
        background: "#0f172a",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "30px"
      }}
    >
      <div>
        <h1 style={{
          fontSize: "100px",
          fontWeight: "bold",
          color: "#0d6efd",
          margin: 0
        }}>
          404
        </h1>

        <h2 className="fw-bold mt-3">
          Oops! Page Not Found
        </h2>

        <p style={{ color: "#94a3b8", fontSize: "17px" }}>
          Sorry, the page you are looking for doesn't exist
          or has been moved.
        </p>

        <Link
          to="/"
          className="btn btn-primary mt-3 px-4 py-2"
        >
          <i className="bi bi-house-door me-2"></i>
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default errorpage