import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Profile from "./components/Profile";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

import "./App.css";
import profileImage from "./assets/profile.jpg";

function App() {
  const projects = [
    {
      id: 1,
      name: "Portfolio Website",
      image: "https://via.placeholder.com/300",
      description: "Personal portfolio built with React",
      link: "#",
      techStack: ["React", "CSS"],
      featured: true,
    },
    {
      id: 2,
      name: "Todo App",
      image: "https://via.placeholder.com/300",
      description: "Simple task manager",
      link: "#",
      techStack: ["JavaScript", "HTML", "CSS"],
      featured: false,
    },
  ];

  return (
    <>
      <Navbar />
      <Header message="Welcome to my Developer Portfolio" />

      <Profile
        photo={profileImage}
        title="Frontend Developer"
        bio="Learning React step by step and building projects."
      />

      <About />
      <Projects projects={projects} />
      <Footer />
    </>
  );
}

export default App;