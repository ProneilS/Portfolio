import { Cpu, Brain, Code, Shield } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Security Engineer & Full-Stack Developer
            </h3>

            <p className="text-muted-foreground">
              I'm a final-year Electronics & Instrumentation Engineering student
              at Siddaganga Institute of Technology and an Identity & Access
              Management Intern at Accenture, working within the IGA stream on
              enterprise security solutions using SailPoint IdentityNow and
              CyberArk.
            </p>

            <p className="text-muted-foreground">
              On the software side, I build full-stack web applications and
              embedded AI systems — from real-time heart sound classifiers
              running on ESP32 to production-ready web apps with Node.js
              backends. I work across security, software, and hardware layers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              
                <a href="/PROBESTRES.pdf" target="_blank" rel="noopener noreferrer"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Identity & Access Management</h4>
                  <p className="text-muted-foreground">
                    Configuring SailPoint IdentityNow and CyberArk for enterprise
                    IGA and PAM in live client environments at Accenture.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Full-Stack Development</h4>
                  <p className="text-muted-foreground">
                    Developing responsive frontends and powerful backends to bring ideas to life on the web.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Embedded AI</h4>
                  <p className="text-muted-foreground">
                    Building and deploying AI models on microcontrollers and
                    low-resource edge devices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};