import { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ idNumber: "", fullName: "", location: "" });
  const [editIndex, setEditIndex] = useState(null);

  // Add or Update
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.idNumber || !form.fullName || !form.location) return;

    if (editIndex !== null) {
      const updated = [...users];
      updated[editIndex] = form;
      setUsers(updated);
      setEditIndex(null);
    } else {
      setUsers([...users, form]);
    }

    setForm({ idNumber: "", fullName: "", location: "" });
  };

  const handleEdit = (index) => {
    setForm(users[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#e9eff1",
      }}
    >
      <div
        style={{
          width: "750px",
          background: "#fff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#333" }}>
          Crud Appliction 
        </h1>
        <UserForm
          form={form}
          setForm={setForm}
          handleSubmit={handleSubmit}
          editIndex={editIndex}
        />
        <UserList users={users} handleEdit={handleEdit} handleDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
