import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{
      backgroundColor: 'pink',
      padding: '15px',
      textAlign: 'center'
    }}>
      <Link to="/" style={linkStyle}>🎀 Home</Link>
      <Link to="/episodes" style={linkStyle}>📺 Episodes</Link>
      <Link to="/store" style={linkStyle}>🛍️ Store</Link>
      <Link to="/contact" style={linkStyle}>💌 Contact</Link>
    </nav>
  );
}

const linkStyle = {
  margin: '0 15px',
  textDecoration: 'none',
  color: 'white',
  fontWeight: 'bold',
  fontSize: '18px'
};

export default Navbar;