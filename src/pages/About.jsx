const About = () => {
  return (
    <article className="about active" data-page="about">
      <header>
        <h2 className="h2 article-title">About me</h2>
      </header>

      <section className="about-text">
        <p>
          I'm a Web Developer from Belgrade, Serbia. My specialized focus is Webflow and Divhunt. With 4 years of professional experience, currently at <a href="https://siladigital.com" target="_blank" rel="noopener noreferrer" style={{color: 'var(--electric-blue)', textDecoration: 'none', display: 'inline-block'}}>SILA Digital</a> after previous agency and freelance roles, I've delivered and managed over 100+ projects, including collaborations with major companies such as NASDAQ: SKYX, LinkMe, and BH24Inc.
        </p>

        <p>
          I care about detail, structure, performance, and successful project delivery. The result: websites that look great, work fast, and convert.
        </p>
      </section>

      <section className="service">
        <h3 className="h3 service-title">What i'm doing</h3>

        <ul className="service-list">
          <li className="service-item">
            <div className="service-icon-box">
              <img src="/images/webflow.svg" alt="webflow icon" width="40" />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Webflow</h4>

              <p className="service-item-text">
                Not your average Webflow developer. I build advanced, responsive sites with complex integrations, membership systems, 3D models, and smooth Rive/Lottie animations.
              </p>
            </div>
          </li>

          <li className="service-item">
            <div className="service-icon-box">
              <img src="/images/divhunt.svg" alt="divhunt icon" width="40" />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Divhunt</h4>

              <p className="service-item-text">
                High-performance SPA websites. Fast, responsive, and scalable, with Supabase integrations and full control over design and functionality.
              </p>
            </div>
          </li>

          <li className="service-item">
            <div className="service-icon-box">
              <img src="/images/seo-icon.svg" alt="react nextjs icon" width="40" />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Technical SEO & Optimization</h4>

              <p className="service-item-text">
                Technical SEO & Speed A beautiful site is useless if it's slow. I optimize assets, set up proper semantic structure, schema markup, and ensure 100/100 Lighthouse scores for maximum visibility and user retention.
              </p>
            </div>
          </li>

          <li className="service-item">
            <div className="service-icon-box">
              <img src="/images/pm-icon.svg" alt="shopify icon" width="40" />
            </div>

            <div className="service-content-box">
              <h4 className="h4 service-item-title">Project Management</h4>

              <p className="service-item-text">
              Managed complex projects from concept to delivery with clear processes, efficient communication, and precise team coordination. Focus on results, transparency, and smooth workflows that keep everything on track.
              </p>
            </div>
          </li>
        </ul>
      </section>

    </article>
  );
};

export default About;
