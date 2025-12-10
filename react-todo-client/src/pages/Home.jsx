import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/api";
import { Link } from "react-router-dom";

function Home() {
  const [users, setUsers] = useState([]);

  const loadData = () => {
    getUsers().then((res) => {
      setUsers(res.data);
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id) => {
    await deleteUser(id);
    loadData();
  };

  return (
    <div>
      <h1>Daftar User</h1>

      <table border="1" cellPadding="10" cellSpacing="0" style={{ marginTop: "10px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Email</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nama}</td>
              <td>{u.email}</td>
              <td>
                <Link to={`/edit/${u.id}`} style={{ marginRight: "10px" }}>
                  Edit
                </Link>

                <button onClick={() => handleDelete(u.id)}>
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default Home;
