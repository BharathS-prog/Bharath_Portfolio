import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Globe, BarChart2, Radio, Check, BookOpen, Compass } from 'lucide-react';
import { skillCategoriesData, type SkillProficiencyStatus } from '../data';

export const Skills: React.FC = () => {
  const [activeStatusFilter, setActiveStatusFilter] = useState<string>('All');

  const statusFilters = ['All', 'Comfortable Using', 'Currently Learning', 'Interested in Exploring'];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI & Machine Learning':
        return <Cpu size={22} style={{ color: 'var(--accent-cyan-bright)' }} />;
      case 'Programming & Languages':
        return <Terminal size={22} style={{ color: 'var(--accent-blue)' }} />;
      case 'Web & API Development':
        return <Globe size={22} style={{ color: 'var(--accent-violet)' }} />;
      case 'Data Science & Analytics':
        return <BarChart2 size={22} style={{ color: 'var(--accent-emerald)' }} />;
      default:
        return <Radio size={22} style={{ color: 'var(--accent-amber)' }} />;
    }
  };

  const getStatusBadge = (status: SkillProficiencyStatus) => {
    switch (status) {
      case 'Comfortable Using':
        return { icon: <Check size={12} />, className: 'status-completed', label: 'Comfortable' };
      case 'Currently Learning':
        return { icon: <BookOpen size={12} />, className: 'status-prototype', label: 'Learning' };
      case 'Interested in Exploring':
        return { icon: <Compass size={12} />, className: 'status-research', label: 'Exploring' };
    }
  };

  return (
    <section id="skills" className="position-relative">
      <div className="container site-container">
        <div className="row align-items-end justify-content-between g-3 g-lg-4 mb-4 mb-lg-5">
          <div className="col-12 col-lg-7">
            <span className="section-label">// 03 &bull; Technical Stack</span>
            <h2 className="section-heading">Skills &amp; Technologies</h2>
            <p className="section-subheading">
              The tools I use to architect and ship production AI products — organised by hands-on proficiency.
            </p>
          </div>

          <div className="col-12 col-lg-5 d-flex flex-wrap justify-content-start justify-content-lg-end gap-2">
            {statusFilters.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setActiveStatusFilter(status)}
                aria-pressed={activeStatusFilter === status}
                className={`btn-futuristic filter-pill ${activeStatusFilter === status ? 'btn-futuristic-primary' : 'btn-futuristic-secondary'}`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4 align-items-start">
          {skillCategoriesData.map((group, index) => {
            const visibleSkills =
              activeStatusFilter === 'All'
                ? group.skills
                : group.skills.filter((s) => s.status === activeStatusFilter);

            if (visibleSkills.length === 0) return null;

            return (
              <div key={group.category} className="col-12 col-lg-6">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="card-futuristic p-3 p-sm-4"
                >
                  <div className="d-flex align-items-center gap-3 mb-2">
                    <div className="icon-tile flex-shrink-0">{getCategoryIcon(group.category)}</div>
                    <div>
                      <h3 className="h5 fw-bold m-0" style={{ color: 'var(--text-primary)' }}>
                        {group.category}
                      </h3>
                      <p className="small m-0" style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-2 mt-3">
                    {visibleSkills.map((skill) => {
                      const badgeInfo = getStatusBadge(skill.status);
                      return (
                        <div key={skill.name} className="skill-row">
                          <div>
                            <span className="fw-semibold" style={{ color: 'var(--text-primary)', fontSize: '0.94rem' }}>
                              {skill.name}
                            </span>
                            {skill.note && (
                              <div className="small mt-1" style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                                {skill.note}
                              </div>
                            )}
                          </div>

                          <div className="d-flex align-items-center flex-shrink-0">
                            <span className={`status-pill ${badgeInfo.className}`} style={{ fontSize: '0.72rem' }}>
                              {badgeInfo.icon}
                              <span>{badgeInfo.label}</span>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
