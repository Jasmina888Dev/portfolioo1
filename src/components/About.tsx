import { motion } from "motion/react";
import { SKILLS } from "../constants";
import { Code2, Server, Database, Wrench } from "lucide-react";

const CATEGORY_ICONS = {
  Frontend: <Code2 size={20} />,
  Backend: <Server size={20} />,
  Database: <Database size={20} />,
  Tools: <Wrench size={20} />,
};

export default function About() {
  const categories = ["Frontend", "Backend", "Database", "Tools"] as const;

  return (
    <section id="about" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">About Me</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Turning complex problems into <span className="text-gradient">elegant solutions</span>.
            </h3>
            <div className="space-y-4 text-muted text-lg leading-relaxed">
              <p>
                I'm a passionate Full-stack Developer with a strong foundation in modern web technologies. 
                My journey in tech started with a curiosity about how things work on the internet, 
                which led me to pursue a degree in Computer Science.
              </p>
              <p>
                I specialize in building responsive, user-centric applications using React, Next.js, and Node.js. 
                I believe in writing clean, maintainable code and staying up-to-date with the latest industry trends.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open-source 
                projects, or enjoying a good cup of coffee while reading about software architecture.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {categories.map((cat) => (
              <div key={cat} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group">
                <div className="flex items-center gap-3 mb-4 text-primary">
                  {CATEGORY_ICONS[cat]}
                  <h4 className="font-bold tracking-tight">{cat}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.filter((s) => s.category === cat).map((skill) => (
                    <span
                      key={skill.name}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium group-hover:bg-primary/10 transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
