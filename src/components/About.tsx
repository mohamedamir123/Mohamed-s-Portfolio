
import {
  Code2,
  Palette,
  Rocket,
  Users,
  Monitor,
  Brush,
  Database,
  Wrench,
} from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

const skills = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable, and efficient code following best practices.",
  },
  {
    icon: Palette,
    title: "Modern Design",
    description:
      "Creating beautiful, intuitive interfaces with attention to detail.",
  },
  {
    icon: Rocket,
    title: "Fast Performance",
    description:
      "Optimizing applications for speed and seamless user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working effectively in teams and communicating technical concepts clearly.",
  },
];

const skillTracks = [
  {
    title: "Frontend Development",
    icon: Monitor,
    color: "from-blue-500 to-cyan-500",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend & Databases",
    icon: Database,
    color: "from-orange-500 to-orange-600",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Prisma ORM",
      "REST APIs",
    ],
  },
  {
    title: "UI & Styling",
    icon: Brush,
    color: "from-purple-500 to-pink-500",
    skills: [
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "shadcn/ui",
      "Framer Motion",
      "Responsive Design",
    ],
  },
  {
    title: "Development Tools",
    icon: Wrench,
    color: "from-green-500 to-emerald-500",
    skills: ["Git", "GitHub", "Postman", "Figma"],
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
      <div className="container mx-auto">

        {/* About Me */}
        <ScrollReveal direction="up">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground">
              I'm a Full-Stack Web Developer and Computer Science student
              passionate about building modern, functional, and user-friendly
              web applications. My main focus is creating responsive
              interfaces while developing my skills in back-end systems,
              REST APIs, and database integration. I'm continuously learning
              and exploring software engineering practices to build
              maintainable and reliable solutions for real-world problems.
            </p>
          </div>
        </ScrollReveal>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map(({ icon: Icon, title, description }, index) => (
            <ScrollReveal
              key={title}
              direction="up"
              delay={index * 0.1}
            >
              <div className="bg-background p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>

                <h3 className="text-xl font-semibold mb-2">
                  {title}
                </h3>

                <p className="text-muted-foreground">
                  {description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Technical Skills */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="mt-16 max-w-6xl mx-auto">
            <h3 className="text-2xl font-semibold mb-8 text-center">
              Technical Skills
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillTracks.map(
                ({ icon: Icon, title, color, skills }) => (
                  <div
                    key={title}
                    className="bg-background border border-border rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
                  >
                    {/* Track Header */}
                    <div className="flex items-center gap-3 mb-5">
                      <div
                        className={`bg-linear-to-r ${color} p-2.5 rounded-lg`}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>

                      <h4 className="font-semibold text-lg">
                        {title}
                      </h4>
                    </div>

                    {/* Skills Grid */}
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-muted text-foreground px-3 py-1.5 rounded-md text-sm hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
