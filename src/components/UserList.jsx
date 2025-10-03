function UserList({ users, handleEdit, handleDelete }) {
  if (users.length === 0) {
    return <p style={{ textAlign: "center", color: "#666" }}>No records found</p>;
  }

  return (
    <table style={tableStyle}>
      <thead>
        <tr>
          <th>ID Number</th>
          <th>Full Name</th>
          <th>Location</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user, i) => (
          <tr key={i} style={rowStyle}>
            <td>{user.idNumber}</td>
            <td>{user.fullName}</td>
            <td>{user.location}</td>
            <td>
              <button onClick={() => handleEdit(i)} style={btnEdit}>
                Edit
              </button>
              <button onClick={() => handleDelete(i)} style={btnDelete}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// 🎨 Styles
const tableStyle = {
  width: "80%",
  borderCollapse: "collapse",
  marginTop: "15px",
  textAlign: "center",
  boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
  borderRadius: "8px",
  overflow: "hidden",
};

const rowStyle = {
  borderBottom: "1px solid #ddd",
  transition: "background 0.3s ease",
  cursor: "pointer",
};

const btnEdit = {
  marginRight: "8px",
  padding: "6px 12px",
  background: "#28a745",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const btnDelete = {
  padding: "6px 12px",
  background: "#dc3545",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

// ✅ Add hover effect dynamically with JS
Object.assign(rowStyle, {
  ":hover": { background: "#f9f9f9" },
});

export default UserList;
