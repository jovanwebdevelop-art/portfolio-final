import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const Contact = () => {
  const calendlyRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    // Function to initialize Calendly
    const initCalendly = () => {
      // Clear any existing content
      if (calendlyRef.current) {
        calendlyRef.current.innerHTML = '';
      }

      // Load Calendly script if not already loaded
      const loadScript = () => {
        return new Promise((resolve) => {
          // Check if script already exists
          const existingScript = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
          
          if (existingScript && window.Calendly) {
            resolve();
            return;
          }

          if (!existingScript) {
            const script = document.createElement('script');
            script.src = 'https://assets.calendly.com/assets/external/widget.js';
            script.async = true;
            script.onload = () => resolve();
            document.head.appendChild(script);
          } else {
            // Script exists but Calendly not ready yet
            const checkCalendly = setInterval(() => {
              if (window.Calendly) {
                clearInterval(checkCalendly);
                resolve();
              }
            }, 100);
            setTimeout(() => {
              clearInterval(checkCalendly);
              resolve();
            }, 5000);
          }
        });
      };

      // Initialize widget after script loads
      loadScript().then(() => {
        if (window.Calendly && calendlyRef.current) {
          // Small delay to ensure DOM is ready
          setTimeout(() => {
            if (calendlyRef.current && !calendlyRef.current.querySelector('iframe')) {
              window.Calendly.initInlineWidget({
                url: 'https://calendly.com/jovanwebdevelop/new-meeting',
                parentElement: calendlyRef.current,
              });
            }
          }, 100);
        }
      });
    };

    // Initialize when component mounts or when location changes to contact
    if (location.pathname === '/contact') {
      initCalendly();
    }

    // Cleanup - copy ref to variable to avoid stale closure
    const calendlyElement = calendlyRef.current;
    return () => {
      if (calendlyElement) {
        calendlyElement.innerHTML = '';
      }
    };
  }, [location.pathname]);

  return (
    <article className="contact active" data-page="contact">
      <header>
        <h2 className="h2 article-title">Contact</h2>
      </header>

      <section className="calendly-section">
        <div 
          ref={calendlyRef}
          className="calendly-inline-widget" 
          data-url="https://calendly.com/jovanwebdevelop/new-meeting"
          data-auto-height="true"
        ></div>
      </section>
    </article>
  );
};

export default Contact;
