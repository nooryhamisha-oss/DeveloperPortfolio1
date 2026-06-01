import heroImg from "../assets/hero.jpg";

function Header({ message }) {
  return (
    <header className="header">

      <img src={heroImg} alt="hero" />

      <h1>HAMISHA NOORI</h1>
      <p>{message}</p>

    </header>
  );
}

export default Header;