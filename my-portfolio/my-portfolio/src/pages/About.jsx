function About() {
  return (
    <section className="page-panel">
      <div className="section-intro">
        <p className="eyebrow">About me</p>
        <h1>I am Passionated in Building secure website with modern clean,clear and profissional with MERN Stack.</h1>
      </div>
      <div className="about-grid">
        <div>
          <h2>My Self</h2>
          <p>
                 <img 
        src="/abdu2.jpg" 
        alt="Abduljewad Edres Profile" 
        className="profile-img" 
        width="150"
        height="160"
      />
             My name is   ABDULJEWAD EDRES JEMAL. currently i am 4th year Haramaya University student .I am a developer focused on delivering secure, scalable web applications. My interest is in developing full stack website based on MERN stack  like:
            React, Node.js, API design, and structured databases for real-world software.
          </p>
          <p>
            I enjoy turning product requirements into efficient solutions and writing code that is easy
            to maintain, test, and ship.
          </p>
        </div>
        <div>
          <h2>Academic & technical strengths</h2>
          <ul>
            <li>I  have  foundation on  full stack website development,  specially  i have strong base on frontened development. </li>
            <li>Practical experience with full-stack projects and security best practices9you can check my works likee  sec-share,uniflow.....</li>
            <li>Focused on fast development,clear and clean, professional visuals</li>
          </ul>
        </div>
      </div>
                                      MY ASSETS
      <div className="skills-panel">
        <div>
          <h3>Frontend</h3>
          <p>React.js, HTML5, CSS3, Responsive UI9, (java script)</p>
        </div>
        <div>
          <h3>Backend</h3>
          <p>Node.js, Express, REST APIs, Authentication,php</p>
        </div>
        <div>
          <h3>Tools / Databases</h3>
          <p>Git, Vite, MySQL, MongoDB</p>
        </div>
      </div>
    </section>
  )
}

export default About
