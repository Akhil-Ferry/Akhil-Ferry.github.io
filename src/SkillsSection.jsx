import { useState } from 'react';
import './SkillsSection.css';

// Add or replace these logo files in public/. Missing logos use initials.
const skillRows = [
  [
    ['Python', 'python.png', 'PY'], ['C++', 'c++.png', 'C++'],
    ['JavaScript', 'javascript.png', 'JS'], ['Django', 'django.png', 'DJ'],
    ['Flask', 'flask.png', 'FL'], ['React.js', 'react.png', 'RE'],
    ['FastAPI', 'FastAPI.png', 'FA'],
    ['REST APIs', 'rest-apis.png', 'API'],
  ],
  [
    ['PyTorch', 'pytorch.png', 'PT'], ['TensorFlow', 'tensorflow.png', 'TF'],
    ['LangChain', 'langchain.png', 'LC'], ['Scikit-learn', 'scikit-learn.png', 'SK'],
    ['Hugging Face', 'hugging-face.png', 'HF'],
  ],
  [
    ['Pandas', 'pandas.png', 'PD'], ['NumPy', 'numpy.png', 'NP'],
    ['MySQL', 'mysql.png', 'MY'], ['PostgreSQL', 'postgresql.png', 'PG'],
    ['MongoDB', 'mongodb.png', 'MO'], ['Docker', 'docker.png', 'DK'],
    ['Git', 'github.svg', 'GT'],
  ],
];

function SkillLogo({ name, filename, initials }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className="skill-tab-fallback" aria-hidden="true">{initials}</span>
  ) : (
    <img className={`skill-tab-logo${name === 'Git' ? ' skill-tab-logo-git' : ''}`}
      src={`${import.meta.env.BASE_URL}${filename}`} alt="" width="16" height="16"
      loading="lazy" decoding="async"
      onError={() => setFailed(true)} />
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-header">
          <h2 id="skills-title" className="section-title">Technical Skills</h2>
          <div className="title-underline" />
        </div>
        <div className="skills-marquees">
          {skillRows.map((row, index) => (
            <div className="skills-row" key={index}>
              <div className="skills-track" style={{ '--scroll-duration': `${55 + index * 7}s` }}>
                {[0, 1].map(copy => (
                  <ul className="skills-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                    {Array.from({ length: 3 }, () => row).flat().map(([name, filename, initials], itemIndex) => (
                      <li className="skill-tab" key={`${name}-${itemIndex}`} aria-hidden={itemIndex >= row.length ? true : undefined}>
                        <SkillLogo name={name} filename={filename} initials={initials} />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
