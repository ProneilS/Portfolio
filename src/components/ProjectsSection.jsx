import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
    {
    id: 1,
    title: "SecureAccess",
    description: "AI-Powered Authentication System with Real-Time Anomaly Detection",
    image: "secureaccess.jpeg",
    tags: ["Node.js", "Express", "PostgreSQL", "Python", "JWT"],
    demoUrl: "https://secure-access-ui.vercel.app",
    githubUrl: "https://github.com/ProneilS/secure-access",
  },
  {
    id: 2,
    title: "AI Stethoscope",
    description: "ESP32-edge AI stethoscope for real-time heart sound classification across 4 heart valves with up to 90% accuracy.",
    image: "visualisation.jpeg",
    tags: ["ESP32", "TinyML", "TensorFlow", "Edge AI"],
    demoUrl: "#",
    githubUrl: "https://github.com/ProneilS/AI-Stethoscope",
  },
  {
    id: 3,
    title: "Personal Portfolio",
    description: "Full-stack portfolio with React frontend, Node.js/Express backend, MySQL database, and RESTful API. Lighthouse score: 97.",
    image: "portfolio-thumbnail.png",
    tags: ["React", "Node.js", "MySQL", "Tailwind CSS"],
    demoUrl: "https://www.proneil.dev",
    githubUrl: "https://github.com/ProneilS/Portfolio",
  },
  {
    id: 4,
    title: "Robotic Hand",
    description: "Gesture-controlled robotic hand performing yoga mudras using 4 servo motors with real-time LED display identification.",
    image: "robothand.jpeg",
    tags: ["Robotics", "Servo", "Embedded", "Arduino"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 5,
    title: "Flappy Bird Clone",
    description: "A browser-based remake of Flappy Bird using vanilla JS and HTML5 Canvas.",
    image: "flappy-thumbnail.jpg",
    tags: ["JavaScript", "HTML5", "Canvas"],
    demoUrl: "https://flappy-bird-ruby-omega.vercel.app",
    githubUrl: "https://github.com/ProneilS/flappyBird",
  },
];


export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/proneils"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
