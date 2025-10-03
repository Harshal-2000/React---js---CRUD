function UserForm({ form, setForm, handleSubmit, editIndex }) {
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "20px",
        display: "flex",
        gap: "10px",
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      <input
        type="text"
        name="idNumber"
        placeholder="ID Number"
        value={form.idNumber}
        onChange={handleChange}
        style={inputStyle}
      />
      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={form.fullName}
        onChange={handleChange}
        style={inputStyle}
      />
      <input
        type="text"
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        style={inputStyle}
      />
      <button type="submit" style={buttonPrimary}>
        {editIndex !== null ? "Update" : "Add"}
      </button>
    </form>
  );
}

// 🎨 Styles
const inputStyle = {
  padding: "8px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  flex: "1",
  minWidth: "150px",
};

const buttonPrimary = {
  padding: "8px 15px",
  background: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default UserForm;
