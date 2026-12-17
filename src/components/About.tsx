import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Code2, Building2, Target, Award, Briefcase, GraduationCap, Users } from 'lucide-react';
import { educationList } from '../data';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: <Rocket size={20} style={{ color: 'var(--accent-cyan-bright)' }} />,
      title: 'Running Vyraxon',
      description: 'Leading an AI & SaaS company — scoping client bottlenecks, architecting production solutions, and shipping commercial AI tools to live users.'
    },
    {
      icon: <Code2 size={20} style={{ color: 'var(--accent-blue)' }} />,
      title: 'Engineering Production AI',
      description: 'Building full-stack AI applications with Python, FastAPI, Next.js, computer vision pipelines, and generative AI workflows.'
    },
    {
      icon: <Building2 size={20} style={{ color: 'var(--accent-violet)' }} />,
      title: 'Business & Strategy',
      description: 'Turning shipped products into recurring SaaS and B2B automation engagements — pricing, positioning, and enterprise pilots.'
    },
    {
      icon: <Users size={20} style={{ color: 'var(--accent-emerald)' }} />,
      title: 'B.Tech AI & Data Science',
      description: 'Studying at AVS Engineering College, Salem (CGPA 8.00 / 10.00) while applying coursework directly to real AI products.'
    }
  ];

  return (
    <section id="about" className="position-relative">
      <div className="container site-container">
        <div className="section-heading-wrapper">
          <span className="section-label">// 01 &bull; About Me &amp; Direction</span>
          <h2 className="section-heading">Founder by Role. Engineer by Practice.</h2>
          <p className="section-subheading">
            Founder &amp; CEO of Vyraxon, AI &amp; SaaS architect, and B.Tech Artificial Intelligence &amp; Data Science student.
          </p>
        </div>

        <div className="row g-4 align-items-stretch mb-4 mb-lg-5">
          {/* Main Story */}
          <div className="col-12 col-lg-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="card-futuristic p-4 h-100"
            >
              <h3 className="h4 fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                From Student Builder to AI Company Founder
              </h3>
              <p className="about-copy">
                I'm Bharath S, Founder &amp; CEO of <strong style={{ color: '#fff' }}>Vyraxon</strong> — an AI &amp; SaaS
                company that builds production-grade intelligent software for real operational problems. Vyraxon delivers
                commercial AI and web solutions: computer vision supervision systems, AI matching platforms, IoT telemetry
                analytics, and custom SaaS products.
              </p>
              <p className="about-copy">
                Alongside running Vyraxon, I am pursuing a B.Tech in Artificial Intelligence &amp; Data Science at
                AVS Engineering College, Salem, with a CGPA of 8.00 / 10.00. My work sits where deep technical
                engineering meets product ownership: I design the architecture, build the full stack, and ship it to
                live users.
              </p>
              <p className="about-copy mb-0">
                My focus now is scaling Vyraxon through B2B AI automation, custom SaaS development, and enterprise
                collaborations — while continuing to publish shipped products that prove the capability.
              </p>

              <div className="d-flex flex-wrap gap-3 pt-3 mt-4 border-top" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="d-flex align-items-center gap-2">
                  <Award size={18} style={{ color: 'var(--accent-cyan-bright)' }} />
                  <span style={{ fontSize: '0.88rem', color: '#ffffff', fontWeight: 600 }}>
                    CGPA: 8.00 / 10.00
                  </span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <Briefcase size={18} style={{ color: 'var(--accent-violet)' }} />
                  <span style={{ fontSize: '0.88rem', color: '#ffffff', fontWeight: 600 }}>
                    Founder &amp; CEO @ Vyraxon
                  </span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <Target size={18} style={{ color: 'var(--accent-emerald)' }} />
                  <span style={{ fontSize: '0.88rem', color: '#ffffff', fontWeight: 600 }}>
                    Data Science Intern @ Imagecon Technologies
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Education Milestones: 2-column grid, 1-column on mobile */}
          <div className="col-12 col-lg-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="card-futuristic p-4 h-100"
            >
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="section-label mb-0">// Education</span>
                <GraduationCap size={18} style={{ color: 'var(--accent-cyan-bright)' }} />
              </div>

              <div className="edu-grid">
                {educationList.map((edu) => (
                  <div key={edu.degree} className="edu-tile">
                    <div className="edu-period">{edu.period}</div>
                    <h4 className="edu-degree">{edu.degree}</h4>
                    <div className="edu-institution">{edu.institution}</div>
                    <span className="status-pill status-completed mt-2">{edu.score}</span>
                    {edu.details && <p className="edu-details mb-0">{edu.details}</p>}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Pillars */}
        <div className="row g-4">
          {pillars.map((pillar, index) => (
            <div key={index} className="col-12 col-sm-6 col-lg-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="card-futuristic p-4 h-100"
              >
                <div className="icon-tile mb-3">{pillar.icon}</div>
                <h4 className="h6 fw-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {pillar.title}
                </h4>
                <p className="small mb-0">{pillar.description}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
