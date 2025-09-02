import { useQuery } from "@tanstack/react-query";
import api from "../../api/axios";
import { useAuth } from "../auth/authProvider";
import { useNavigate } from "react-router-dom";

async function fetchContacts() {
  const res = await api.get("/ContactPersons");
  return res.data;
}

export default function ContactPersons() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const { data, error, isLoading, isError } = useQuery({
    queryKey: ["contact-persons"],
    queryFn: fetchContacts,
  });

  if (isLoading) return <p style={{ padding: 16 }}>Loading contact persons…</p>;
  if (isError) {
    // If unauthorized, force logout so user returns to login
    if (error?.response?.status === 401) {
      logout();
      navigate("/login", { replace: true });
    }
    return (
      <div style={{ padding: 16 }}>
        <p style={{ color: "red" }}>
          Failed to fetch contact persons: {error?.message || "Unknown error"}
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, fontFamily: "sans-serif" }}>
      <h2>Contact Persons</h2>
      {!data?.length ? (
        <p>No contacts found.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Designation</th>
              <th>Email</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {data.map((c, idx) => (
              <tr key={c.id || idx}>
                <td>{idx + 1}</td>
                <td>{c.name || c.fullName || "-"}</td>
                <td>{c.designation || "-"}</td>
                <td>{c.email || "-"}</td>
                <td>{c.phone || c.mobile || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div style={{ marginTop: 12 }}>
        <button onClick={logout}>Sign out</button>
      </div>
    </div>
  );
}
