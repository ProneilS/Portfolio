import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Security / IAM
  { name: "SailPoint IdentityNow", category: "security" },
  { name: "CyberArk", category: "security" },
  { name: "Identity Governance & Administration", category: "security" },
  { name: "Privileged Access Management", category: "security" },
  { name: "RBAC / Zero Trust", category: "security" },

  // Frontend
  { name: "React.js", category: "frontend" },
  { name: "JavaScript (ES6+)", category: "frontend" },
  { name: "HTML / CSS", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Framer Motion", category: "frontend" },

  // Backend
  { name: "Node.js", category: "backend" },
  { name: "Express", category: "backend" },
  { name: "MySQL", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "Python", category: "backend" },

  // Tools & Embedded
  { name: "ESP32 / Arduino", category: "tools" },
  { name: "TensorFlow / Keras", category: "tools" },
  { name: "Git / GitHub", category: "tools" },
  { name: "C / C++", category: "tools" },
  { name: "MATLAB", category: "tools" },
];

const categories = ["all", "security", "frontend", "backend", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          {filteredSkills.map((skill, key) => (
            <span
              key={key}
              className="px-4 py-2 rounded-full bg-card border border-primary/20 text-sm font-medium text-foreground hover:border-primary/60 hover:bg-primary/10 transition-colors duration-300"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};