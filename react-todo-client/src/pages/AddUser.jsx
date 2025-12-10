import { useState } from "react";
import { createUser } from "../api/api";
import { useNavigate } from "react-router-dom";

function AddUser() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: "",
    email: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createUser(form);
    navigate("/");
  };

  return (
    <div>
      <h1>Tambah User</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nama</label><br />
          <input
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            required
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Email</label><br />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: "15px" }}>
          Simpan
        </button>
      </form>
    </div>
  );
}

export default AddUser;
