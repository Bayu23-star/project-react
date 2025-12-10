import { useEffect, useState } from "react";
import { getUserById, updateUser } from "../api/api";
import { useParams, useNavigate } from "react-router-dom";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: "",
    email: ""
  });

  useEffect(() => {
    getUserById(id).then((res) => {
      setForm(res.data);
    });
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateUser(id, form);
    navigate("/");
  };

  return (
    <div>
      <h1>Edit User</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nama</label><br />
          <input
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Email</label><br />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <button type="submit" style={{ marginTop: "15px" }}>
          Update
        </button>
      </form>
    </div>
  );
}

export default EditUser;
