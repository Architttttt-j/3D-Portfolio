import React from "react";
import { motion } from "framer-motion";
import { skills, experiences } from "../constants";
import CTA from "../components/CTA";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const About = () => {
  return (
    <section className="max-container">
      {/* HEADER */}
      <motion.h1
        className="head-text"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Hello, I'm{" "}
        <span className="blue-gradient_text font-semibold drop-shadow">
          Archit
        </span>
      </motion.h1>

      <motion.div
        className="mt-5 flex flex-col gap-3 text-slate-500 max-w-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <p>
          I’m an engineering student interested in technology and software
          development, focused on learning, building, and solving problems
          through practical applications.
        </p>
      </motion.div>

      {/* SKILLS */}
      <div className="py-14">
        <motion.h3
          className="subhead-text"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Skills
        </motion.h3>

        <motion.div
          className="mt-16 flex flex-wrap gap-12"
          initial="hidden"
          animate="visible"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={fadeUp}
              custom={index}
              whileHover={{ scale: 1.12, rotate: 2 }}
              className="block-container w-20 h-20 cursor-pointer"
            >
              <div className="btn-back rounded-xl" />
              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* EXPERIENCE */}
      <div className="py-16">
        <motion.h3
          className="subhead-text"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          Work Experience
        </motion.h3>

        <motion.p
          className="mt-4 max-w-2xl text-slate-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Hands-on experience through academic projects, hackathons, and
          collaborative work, focusing on software development and
          problem-solving.
        </motion.p>

        {/* Timeline */}
        <div className="mt-12 relative">
          <div className="absolute left-4 top-0 h-full w-[2px] bg-slate-300" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="relative pl-12"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index}
              >
                {/* Timeline Dot */}
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="absolute left-0 top-3 w-10 h-10 rounded-full flex items-center justify-center shadow-md"
                  style={{ backgroundColor: exp.iconBg }}
                >
                  <img
                    src={exp.icon}
                    alt={exp.company}
                    className="w-6 h-6 object-contain"
                  />
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <h4 className="text-lg font-semibold text-slate-800">
                    {exp.title}
                  </h4>
                  <p className="text-sm text-slate-500">
                    {exp.company} • {exp.date}
                  </p>

                  <ul className="mt-3 list-disc list-inside text-slate-600 space-y-1">
                    {exp.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <hr className = "border-slate-200"/>
            <CTA />
    </section>
  );
};

export default About;
