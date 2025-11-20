const Resume = () => {
  return (
    <article className="resume active" data-page="resume">
      <header>
        <h2 className="h2 article-title">Resume</h2>
      </header>

      <section className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="book-outline"></ion-icon>
          </div>

          <h3 className="h3">Education</h3>
        </div>

        <ol className="timeline-list">
          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">Technical School '9. Maj'</h4>

            <span>2016 — 2020</span>

            <p className="timeline-text">
              Established a strong technical foundation in web programming, focusing on core concepts of computer science and early front-end implementation.
            </p>
          </li>

          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">Higher Education Technical School of Professional Studies in Novi Sad (VTSNS)</h4>

            <span>2020 — 2024</span>

            <p className="timeline-text">
              Web Development Major. Gained comprehensive knowledge in modern website creation and scalable front-end architecture, directly applicable to today's agency environment.
            </p>
          </li>
        </ol>
      </section>

      <section className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="book-outline"></ion-icon>
          </div>

          <h3 className="h3">Experience</h3>
        </div>

        <ol className="timeline-list">
          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">Web Developer – Mentor Agency</h4>

            <span>Feb 2023 — Aug 2024</span>

            <p className="timeline-text">
              Delivered B2B and e-commerce projects for key domestic clients, including: Karin Komerc, Konkav Konveks, and ZGOP. Gained foundational expertise in end-to-end project execution and direct client communication, successfully operating during academic studies.
            </p>
          </li>

          <li className="timeline-item">
            <h4 className="h4 timeline-item-title">Web Developer / Project Manager – SILA Digital</h4>

            <span>Aug 2024 — Present</span>

            <p className="timeline-text">
              Developed and managed over $100+ projects, spanning from high-growth startups to publicly traded companies. Specialized in delivering scalable, high-speed solutions (Webflow/Divhunt) for international clientele, ensuring precise technical execution and strategic project alignment.
            </p>
          </li>
        </ol>
      </section>
    </article>
  );
};

export default Resume;
