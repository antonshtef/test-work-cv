import React from "react";
import "./CVLayout.scss";
import cvData from "../../assets/cvData";

const CVLayout = ({ setShowModal }) => {
  return (
    <div className='cv-layout'>
      <header className='cv-header'>
        <h1 className='cv-header__name'>{cvData.name}</h1>
        <p className='cv-header__contact'>{cvData.contact}</p>
      </header>

      <section className='cv-section cv-section--experience'>
        <h2 className='cv-section__title'>Relevant Experience</h2>
        <span className='cv-section__line'></span>
        {cvData.experience.map((item, index) => (
          <div key={index} className='cv-card'>
            <div className='cv-card__left'>
              <p className='cv-card__period'>{item.period}</p>
            </div>

            <div className='cv-card__center'>
              <p className='cv-card__company'>{item.company}</p>
              <h3 className='cv-card__role'>{item.role}</h3>
              <ul className='cv-card__details'>
                {item.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
            </div>

            <div className='cv-card__right'>
              <p className='cv-card__location'>{item.location}</p>
            </div>
          </div>
        ))}
      </section>

      <section className='cv-section cv-section--education'>
        <h2 className='cv-section__title'>Education</h2>
        <span className='cv-section__line'></span>
        {cvData.education.map((item, index) => (
          <div key={index} className='cv-card'>
            <div className='cv-card__left'>
              <p className='cv-card__period'>{item.period}</p>
            </div>

            <div className='cv-card__center'>
              <p className='cv-card__institution'>{item.institution}</p>
              <h3 className='cv-card__degree'>{item.degree}</h3>
              <ul className='cv-card__details'>
                {item.details.map((detail, i) => (
                  <li key={i}>{detail}</li>
                ))}
              </ul>
            </div>

            <div className='cv-card__right'>
              <p className='cv-card__location'>{item.location}</p>
            </div>
          </div>
        ))}
      </section>

      <section className='cv-section cv-section--extracurricular'>
        <h2 className='cv-section__title'>Extracurricular & Awards</h2>
        <span className='cv-section__line'></span>
        {cvData.extracurricular.map((item, index) => (
          <div key={index} className='cv-card cv-card__extracurricular'>
            <div className='cv-card__left'>
              <p className='cv-card__period'>{item.period}</p>
            </div>

            <div className='cv-card__center'>
              <p className='cv-card__institution'>{item.title}</p>
            </div>
          </div>
        ))}
      </section>

      <section className='cv-section cv-section--skills'>
        <h2 className='cv-section__title'>Additional information & skills</h2>
        <span className='cv-section__line'></span>
        <div className='cv-card cv-card__skills'>
          <div className='cv-card__left'>
            <p className='cv-card__title'>Languages:</p>
            <p className='cv-card__title'>Additional Skills:</p>
          </div>

          <div className='cv-card__center'>
            <div className='cv-card__languages'>
              {cvData.languages
                .map((item) => `${item.name} (${item.level})`)
                .join(", ")}
            </div>
            <div className='cv-card__skills'>{cvData.skills.join(", ")}</div>
          </div>
        </div>
      </section>

      <button className='review-button' onClick={() => setShowModal(true)}>
        Review
      </button>
    </div>
  );
};

export default CVLayout;
