import './App.css';

function App() {
  return (
    <div className="App">
      <header className="header">
        <h1>Hi, I'm Karthik Reddy 👋</h1>
        <p>Aspiring SOC Analyst | Cybersecurity Enthusiast | MCA Graduate</p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          I am passionate about cybersecurity and technology. Currently focusing
          on SOC Analyst role, with hands-on practice in networking, ethical
          hacking, and security tools.
        </p>
      </section>

      <section className="projects">
        <h2>Projects</h2>
        <ul>
          <li>🔹 VulnHub Lab Walkthroughs</li>
          <li>🔹 Windows 7 Exploitation from Kali Linux</li>
          <li>🔹 Dark Web Safety Guide</li>
        </ul>
      </section>

      <section className="contact">
        <h2>Contact</h2>
        <p>Email: <a href="mailto:karthik@example.com">karthik@example.com</a></p>
        <p>GitHub: <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">github.com/yourusername</a></p>
        <p>LinkedIn: <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">linkedin.com/in/yourusername</a></p>
      </section>
    </div>
  );
}

export default App;
