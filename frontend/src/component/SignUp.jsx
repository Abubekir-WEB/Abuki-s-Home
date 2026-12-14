
import { useState } from "react";
import axios from "axios";
import "./SignUp.css";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handlesubmit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:4000/user/signup",
        {
          firstname,
          lastname,
          email,
          password,
        }
      );

      console.log(response.data);

      // Navigate only after successful registration
      navigate("/");
    } catch (error) {
      console.log(error);

      setError(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-badge">Abuki's Home</div>

        <h1 className="signup-title">
          Create <span>your account</span>
        </h1>

        <p className="signup-subtitle">
          Join the conversation today.
        </p>

        <form
          className="signup-form"
          onSubmit={handlesubmit}
          method="post"
        >
          <div className="signup-name-row">
            <div>
              <label className="signup-label" htmlFor="firstname">
                First name
              </label>

              <input
                id="firstname"
                className="signup-input"
                type="text"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
                placeholder="First name"
                required
              />
            </div>

            <div>
              <label className="signup-label" htmlFor="lastname">
                Last name
              </label>

              <input
                id="lastname"
                className="signup-input"
                type="text"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
                placeholder="Last name"
                required
              />
            </div>
          </div>

          <label className="signup-label" htmlFor="email">
            Email
          </label>

          <input
            id="email"
            className="signup-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <label className="signup-label" htmlFor="password">
            Password
          </label>

          <input
            id="password"
            className="signup-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            required
          />

          {error && <p className="signup-error">{error}</p>}

          <button
            className="signup-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Sign up"}
          </button>
        </form>

        <p className="signup-footer">
          Already have an account?{" "}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
          >
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
