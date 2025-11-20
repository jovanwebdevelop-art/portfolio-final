import { useParams, Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { projects } from '../data/projects.js';

const ProjectDetail = () => {
  const { projectSlug } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const foundProject = projects.find(p => p.slug === projectSlug);
    if (foundProject) {
      setProject(foundProject);
    } else {
      navigate('/portfolio');
    }
  }, [projectSlug, navigate]);

  // Funkcija za proveravanjem validnosti sadržaja
  const isValidContent = (block) => {
    switch (block.type) {
      case 'text':
        return block.title && block.title.trim() !== '' && block.content && block.content.trim() !== '';
      
      case 'image':
        return block.src && block.src.trim() !== '';
      
      case 'technologies':
        return block.items && block.items.length > 0 && block.items.some(item => item && item.trim() !== '');
      
      case 'links':
        return block.links && block.links.some(link => link.url && link.url !== '#' && link.url.trim() !== '');
      
      default:
        return false;
    }
  };

  // Funkcija za renderovanje različitih tipova content blokova
  const renderContentBlock = (block, index) => {
    // Ne renderuj blok ako nema valjan sadržaj
    if (!isValidContent(block)) {
      return null;
    }

    switch (block.type) {
      case 'text':
        return (
          <div key={index} className="content-block text-block">
            <h3>{block.title}</h3>
            <p>{block.content}</p>
          </div>
        );
      
      case 'image':
        return (
          <div key={index} className="content-block image-block">
            <div className="image-container">
              <img src={`/images/${block.src}`} alt={block.alt || block.title || 'Project image'} />
              {block.caption && block.caption.trim() !== '' && (
                <p className="image-caption">{block.caption}</p>
              )}
            </div>
          </div>
        );
      
      case 'technologies': {
        const validTechs = block.items.filter(tech => tech && tech.trim() !== '');
        return (
          <div key={index} className="content-block technologies-block">
            <h3>{block.title}</h3>
            <ul className="tech-list">
              {validTechs.map((tech, techIndex) => (
                <li key={techIndex} className="tech-item">{tech}</li>
              ))}
            </ul>
          </div>
        );
      }
      
      case 'links': {
        const validLinks = block.links.filter(link => link.url && link.url !== '#' && link.url.trim() !== '');
        return (
          <div key={index} className="content-block links-block">
            <h3>{block.title}</h3>
            <div className="links-container">
              {validLinks.map((link, linkIndex) => (
                <a 
                  key={linkIndex}
                  href={link.url} 
                  className={`project-link ${link.type}-link`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <ion-icon name={link.type === 'live' ? 'globe-outline' : 'logo-github'}></ion-icon>
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        );
      }
      
      default:
        return null;
    }
  };

  if (!project) {
    return (
      <article className="project-detail active" data-page="project-detail">
        <div className="loading">Loading...</div>
      </article>
    );
  }

  return (
    <article className="project-detail active" data-page="project-detail">
      <header>
        <div className="project-detail-header">
          <Link 
            to={`/portfolio${searchParams.get('filter') ? `?filter=${searchParams.get('filter')}` : ''}`} 
            className="back-button"
          >
            <ion-icon name="arrow-back-outline"></ion-icon>
            <span>Back to Portfolio</span>
          </Link>
          <h2 className="h2 article-title">{project.title}</h2>
          <p className="project-detail-category">{project.type}</p>
        </div>
      </header>

      <section className="project-detail-content">
        <div className="content-blocks">
          {project.contentBlocks && project.contentBlocks.map((block, index) => 
            renderContentBlock(block, index)
          )}
        </div>
      </section>
    </article>
  );
};

export default ProjectDetail;
