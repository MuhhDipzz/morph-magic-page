import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Code2, Palette, Rocket, Users } from "lucide-react";

const values = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable solutions",
  },
  {
    icon: Palette,
    title: "Design First",
    description: "Beautiful interfaces that users love",
  },
  {
    icon: Rocket,
    title: "Innovation",
    description: "Always learning, always improving",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Building together with clients",
  },
];

export const About = () => {
  return (
    <section id="about" className="relative py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              About Me
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate creative developer with over 5 years of experience
                crafting digital experiences that make a difference. My journey started
                with a simple curiosity about how websites work, and it's evolved into
                a love for creating products that people actually enjoy using.
              </p>
              
              <p>
                I specialize in building modern web applications using React, TypeScript,
                and cutting-edge design principles. But beyond the code, I believe in
                creating experiences that are intuitive, accessible, and delightful.
              </p>
              
              <p>
                When I'm not coding, you'll find me exploring new design trends,
                contributing to open-source projects, or sharing knowledge with the
                developer community.
              </p>
            </div>
          </motion.div>

          {/* Right Column - Values */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="group h-full p-6 bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_30px_hsl(var(--primary)/0.15)]">
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all duration-300"
                    whileHover={{
                      rotate: [0, -10, 10, 0],
                      scale: 1.1,
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    <value.icon className="w-6 h-6 text-primary" />
                  </motion.div>
                  
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {value.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
