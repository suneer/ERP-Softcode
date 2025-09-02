import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./authProvider";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [userName, setUserName] = useState("pm@shopkees.com"); // you can leave blank
  const [password, setPassword] = useState("Password123@");    // you can leave blank
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const ok = await login(userName, password);
    setLoading(false);
    if (ok) navigate("/contacts");
    else setError("Invalid credentials or server error");
  };

  return (
    <div style={{ maxWidth: 360, margin: "60px auto", fontFamily: "sans-serif" }}>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Username</label>
          <input
            style={{ width: "100%", padding: 8 }}
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="user@example.com"
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Password</label>
          <input
            style={{ width: "100%", padding: 8 }}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>
        <button disabled={loading} type="submit" style={{ padding: "8px 14px" }}>
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
