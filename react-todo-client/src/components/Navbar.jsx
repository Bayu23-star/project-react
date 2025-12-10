import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.title}>CRUD App</h2>
      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/add" style={styles.link}>Add User</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#282c34",
  },
  title: {
    color: "#fff",
  },
  link: {
    marginLeft: "15px",
    color: "#61dafb",
    textDecoration: "none",
    fontSize: "16px",
  },
};

export default Navbar;
