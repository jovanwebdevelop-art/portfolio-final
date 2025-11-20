import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';

const Portfolio = () => {
  return (
    <article className="portfolio active" data-page="portfolio">
      <header>
        <h2 className="h2 article-title">Portfolio</h2>
      </header>

      <section className="projects">
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.id} className="project-item active" data-filter-item data-category={project.category}>
              <Link to={`/portfolio/${project.slug}`}>
                <figure className="project-img">
                  <div className="project-item-icon-box">
                    <ion-icon name="eye-outline"></ion-icon>
                  </div>

                  <img src={`/images/${project.image}`} alt={project.title} loading="lazy" />
                </figure>

                <h3 className="project-title">{project.title}</h3>

                <p className="project-category">{project.type}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
};

export default Portfolio;
