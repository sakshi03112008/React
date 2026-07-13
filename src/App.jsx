import "./App.css";
import { motion } from "framer-motion";
import profile from "./assets/it's me.jpeg";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";


function App() {

return (

<>
{/* ================= HERO ================= */}

<section className="hero" id="home">

  <motion.div
    className="hero-content"
    initial={{opacity:0, x:-100}}
    animate={{opacity:1, x:0}}
    transition={{duration:1}}
  >

    <h1>
      Hi, I'm <span>Sakshi Mane</span>
    </h1>

    <h2>
      React Developer | Frontend Developer
    </h2>

    <p>
      I create responsive websites using React JS,
      JavaScript, HTML and CSS.
    </p>

    <button>
      Hire Me
    </button>

  </motion.div>


  <motion.div
    className="hero-image"
    initial={{opacity:0, scale:0.5}}
    animate={{opacity:1, scale:1}}
    transition={{duration:1}}
  >

    <img 
      src="/it's me.jpeg" 
      alt="Sakshi Profile"
    />

  </motion.div>


</section>

{/* ================= SKILLS ================= */}

<section className="skills" id="skills">

<motion.div
initial={{opacity:0,y:100}}
whileInView={{opacity:1,y:0}}
transition={{duration:1}}
>

<h2>My Skills</h2>

<div className="skill-box">


<div className="skill">
<div className="skill-title">
<span>HTML</span>
<span>95%</span>
</div>

<div className="progress">
<div className="html"></div>
</div>

</div>



<div className="skill">
<div className="skill-title">
<span>CSS</span>
<span>90%</span>
</div>

<div className="progress">
<div className="css"></div>
</div>

</div>



<div className="skill">
<div className="skill-title">
<span>JavaScript</span>
<span>85%</span>
</div>

<div className="progress">
<div className="js"></div>
</div>

</div>



<div className="skill">
<div className="skill-title">
<span>React JS</span>
<span>85%</span>
</div>

<div className="progress">
<div className="react"></div>
</div>

</div>



<div className="skill">
<div className="skill-title">
<span>Bootstrap</span>
<span>80%</span>
</div>

<div className="progress">
<div className="bootstrap"></div>
</div>

</div>



<div className="skill">
<div className="skill-title">
<span>Git & GitHub</span>
<span>75%</span>
</div>

<div className="progress">
<div className="git"></div>
</div>

</div>


</div>

</motion.div>

</section>





{/* ================= PROJECTS ================= */}
{/* ================= PROJECTS ================= */}

<section className="projects" id="projects">

<h2>My Projects</h2>

<div className="project-container">


<div className="project-card">

<img 
src="/project1.jpeg" 
alt="Portfolio Project"
/>

<h3>Portfolio Website</h3>

<p>
React JS portfolio website with animations.
</p>

<button>
View Project
</button>

</div>



<div className="project-card">

<img 
src="/project2.jpeg" 
alt="Amazon Clone"
/>

<h3>Amazon Clone</h3>

<p>
E-commerce website using HTML, CSS and JavaScript.
</p>

<button>
View Project
</button>

</div>



<div className="project-card">

<img 
src="/project3.jpeg" 
alt="Student Management"
/>

<h3>Student Management</h3>

<p>
Java, JDBC and MySQL CRUD project.
</p>

<button>
View Project
</button>

</div>


</div>

</section>










{/* ================= EDUCATION ================= */}


<section className="education" id="education">


<h2>Education</h2>


<div className="timeline">


<motion.div
className="timeline-card"
initial={{opacity:0,x:-100}}
whileInView={{opacity:1,x:0}}
>

<h3>Diploma in Computer Engineering</h3>

<h4>2024 - Present</h4>

<p>
Learning Java, ReactJS, HTML, CSS,
JavaScript and MySQL.
</p>

</motion.div>



<motion.div
className="timeline-card"
initial={{opacity:0,x:100}}
whileInView={{opacity:1,x:0}}
>

<h3>SSC</h3>

<h4>Completed</h4>

<p>
Completed Secondary School Education.
</p>

</motion.div>



</div>


</section>



{/* ================= CERTIFICATES ================= */}

<section className="certificate" id="certificates">

  <motion.h2
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:0.8}}
  >
    My Certificates
  </motion.h2>


  <div className="certificate-container">


    <motion.div
      className="certificate-card"
      initial={{opacity:0, y:80}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.8}}
      whileHover={{scale:1.08}}
    >

      <div className="certificate-icon">
        🏆
      </div>

      <h3>React JS</h3>

      <p>
        Frontend Development Certificate
      </p>

      <button>
        View Certificate
      </button>

    </motion.div>





    <motion.div
      className="certificate-card"
      initial={{opacity:0, y:80}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:1}}
      whileHover={{scale:1.08}}
    >

      <div className="certificate-icon">
        ☕
      </div>

      <h3>Java Programming</h3>

      <p>
        Core Java Programming Certificate
      </p>

      <button>
        View Certificate
      </button>

    </motion.div>






    <motion.div
      className="certificate-card"
      initial={{opacity:0, y:80}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:1.2}}
      whileHover={{scale:1.08}}
    >

      <div className="certificate-icon">
        💻
      </div>

      <h3>Web Development</h3>

      <p>
        HTML, CSS & JavaScript Certificate
      </p>

      <button>
        View Certificate
      </button>

    </motion.div>


  </div>

</section>

{/* ================= FOOTER ================= */}



<footer>


<h2>Sakshi Mane</h2>


<p>
React Developer | Frontend Developer
</p>



<div className="footer-icons">


<a href="#">
<FaGithub/>
</a>


<a href="#">
<FaLinkedin/>
</a>


<a href="#">
<FaInstagram/>
</a>



</div>



<p>
© 2026 All Rights Reserved.
</p>



</footer>



</>

)

}


export default App;