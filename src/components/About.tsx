import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Building2, Code2, GraduationCap, Rocket, Target } from 'lucide-react';
import { educationList } from '../data';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: <Building2 size={20} style={{ color: 'var(--accent-cyan)' }} />,
      title: 'What I Lead at Vyraxon',
      description:
        'As Founder & CEO, I own product direction, system architecture, and delivery for every Vyraxon engagement — from discovery to production deployment.',
    },
    {
      icon: <Code2 size={20} style={{ color: 'var(--accent-blue)' }} />,
      title: 'What I Build',
      description:
        'Full-stack AI applications, computer vision pipelines, FastAPI backends, and Next.js dashboards — including AI Exam & Office Guardian and AI Job Provided Portal.',
    },
    {
      icon: <GraduationCap size={20} style={{ color: 'var(--accent-violet)' }} />,
      title: 'What I Study',
      description:
        'B.Tech in Artificial Intelligence & Data Science at AVS Engineering College, Salem (CGPA: 8.00 / 10.00), with hands-on work in ML, deep learning, and data systems.',
    },
    {
      icon: <Target size={20} style={{ color: 'var(--accent-emerald)' }} />,
      title: 'Where Vyraxon Is Going',
      description:
        'Growing Vyraxon through B2B AI automation, custom SaaS builds, enterprise pilots, and applied R&D partnerships in computer vision and generative AI.',
    },
  ];

  return (
    <section id="about" className="position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="section-heading-wrapper">
          <span className="section-label">// 01 &bull; About Me &amp; Direction</span>
          <h2 className="section-heading">About Me &amp; My Direction</h2>
          <p className="section-subheading">
            Founder &amp; CEO of Vyraxon, building commercial AI and SaaS products while completing my B.Tech in
            AI &amp; Data Science.
          </p>
        </div>

        {/* Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="card-futuristic p-4 mb-4"
        >
          <h3 className="h4 fw-bold mb-3">Building Vyraxon from Product Idea to Production</h3>
          <p style={{ fontSize: '1.02rem', lineHeight: '1.75' }}>
            I'm Bharath S, Founder &amp; CEO of Vyraxon, an AI and SaaS company that builds production AI systems
            and autonomous software for real operational bottlenecks. I lead product architecture, AI engineering,
            and delivery across every Vyraxon engagement — from computer vision pipelines to full-stack SaaS
            platforms.
          </p>
          <p style={{ fontSize: '1.02rem', lineHeight: '1.75' }}>
            Alongside Vyraxon, I'm pursuing a B.Tech in Artificial Intelligence &amp; Data Science at AVS
            Engineering College, Salem (CGPA: 8.00 / 10.00). My work sits where applied AI meets commercial
            product building: real-time proctoring, intelligent talent matching, IoT telemetry, and generative
            design tools.
          </p>
          <p style={{ fontSize: '1.02rem', lineHeight: '1.75' }} className="mb-0">
            At Vyraxon, we partner with businesses on B2B AI automation, custom SaaS development, and applied R&amp;D.
            The goal is simple: ship software that runs in production and creates measurable operational value.
          </p>

          {/* Quick Highlights */}
          <div
            className="d-flex flex-wrap gap-3 pt-3 mt-4 border-top"
            style={{ borderColor: 'var(--border-subtle) !important' }}
          >
            <div className="d-flex align-items-center gap-2">
              <Rocket size={17} style={{ color: 'var(--accent-cyan)' }} />
              <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                Founder &amp; CEO @ Vyraxon
              </span>
            </div>
            <div className="d-flex align-items-center gap-2">
              <Briefcase size={17} style={{ color: 'var(--accent-violet)' }} />
              <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                Data Science Intern @ Imagecon Technologies
              </span>
            </div>
            <div className="d-flex align-items-center gap-2">
              <Target size={17} style={{ color: 'var(--accent-emerald)' }} />
              <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                Generative AI Intern @ Neural GenAI Networks
              </span>
            </div>
          </div>
        </motion.div>

        {/* Education + HSC — 2-column grid, stacks on mobile */}
        <div className="edu-grid mb-5">
          {educationList.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card-futuristic p-4"
            >
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span
                  className="section-label mb-0"
                  style={{ fontSize: '0.68rem', padding: '3px 9px' }}
                >
                  {index === 0 ? '// Education' : '// HSC Foundation'}
                </span>
                <GraduationCap size={17} style={{ color: 'var(--accent-cyan)' }} />
              </div>

              <h4 className="fw-bold mb-1" style={{ fontSize: '1.02rem', lineHeight: '1.35' }}>
                {edu.degree}
              </h4>
              <div className="fw-semibold mb-3" style={{ color: 'var(--accent-cyan-bright)', fontSize: '0.88rem' }}>
                {edu.institution}
              </div>

              <div className="d-flex flex-wrap gap-2 mb-3">
                <span className="status-pill status-prototype" style={{ fontSize: '0.68rem', padding: '3px 9px' }}>
                  {edu.period}
                </span>
                <span className="status-pill status-completed" style={{ fontSize: '0.68rem', padding: '3px 9px' }}>
                  {edu.score}
                </span>
              </div>

              {edu.details && (
                <p className="small mb-0" style={{ fontSize: '0.86rem', lineHeight: '1.55', color: 'var(--text-secondary)' }}>
                  {edu.details}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {/* 4 Pillars */}
        <div className="row g-4">
          {pillars.map((pillar, index) => (
            <div key={pillar.title} className="col-md-6 col-lg-3" style={{ minWidth: 0 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="card-futuristic p-4"
              >
                <div
                  className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                  style={{
                    width: '40px',
                    height: '40px',
                    background: 'var(--bg-inset)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {pillar.icon}
                </div>
                <h4 className="h6 fw-bold mb-2">{pillar.title}</h4>
                <p className="small mb-0" style={{ lineHeight: '1.6' }}>
                  {pillar.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
