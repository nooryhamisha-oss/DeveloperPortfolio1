import { useState } from "react";

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="about">
      <h2>About Me</h2>

      <p>
        I am a beginner frontend developer from Afghanistan,
        currently learning React and building real projects.
      </p>

      {showMore && (
        <p>
          My goal is to become a professional developer,
          work remotely, and build real-world applications that solve problems.
        </p>
      )}

      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Show Less" : "Show More"}
      </button>
    </section>
  );
}

export default About;