function Navbar() {
  return (
    <nav className="navbar">
      <h2>Portfolio</h2>

      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>
          <a href="https://github.com" target="_blank" style={{color:"white"}}>
            GitHub
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;