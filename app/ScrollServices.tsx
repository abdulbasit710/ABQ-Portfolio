'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services } from '../content';
import './scroll-services.css';

const serviceDetails = [
  { timing: 'Design phase · scope agreed together', items: ['Sitemap and page structure', 'Responsive layouts for every screen', 'Type, colour and component system', 'Interaction design', 'Clear hover, empty and error states', 'Design review before development'] },
  { timing: 'Build phase · based on project scope', items: ['Responsive frontend development', 'Backend and database integration', 'Forms and content management', 'Performance and accessibility checks', 'Search metadata and sitemap', 'Domain, hosting and deployment'] },
  { timing: 'Planning and design phase', items: ['Audience and content review', 'Navigation and user flows', 'Wireframes and prototypes', 'GSAP animation', 'Responsive interaction states', 'Reduced-motion support'] },
  { timing: 'Scoped around your catalogue', items: ['Product and category layouts', 'Responsive storefront', 'Shopping cart and checkout setup', 'Content management', 'Mobile shopping experience', 'Testing before launch'] },
  { timing: 'Ongoing · after launch', items: ['Website and content updates', 'Technical troubleshooting', 'Domain and hosting support', 'Deployment assistance', 'Responsive layout fixes', 'Ongoing maintenance'] },
];

export default function ScrollServices() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.scroll-service-copy', root.current);
      panels.forEach((panel, index) => {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: self => { if (self.isActive) setActive(index); },
        });
      });
    }, root);
    return () => context.revert();
  }, []);

  return (
    <div ref={root} className="scroll-services">
      <div className="scroll-service-media" aria-hidden="true">
        {services.map((service, index) => (
          <img key={service.id} className={active === index ? 'current' : ''}
            src={`/services/${service.id}.webp`} alt="" width={1200} height={1600} />
        ))}
        <div className="scroll-service-markers">
          {services.map((service, index) => <span key={service.id} className={active === index ? 'current' : ''} />)}
        </div>
        <span className="scroll-service-caption">0{active + 1} / 05 · {services[active].name}</span>
      </div>
      <div className="scroll-service-details">
        {services.map((service, index) => (
          <article key={service.id} id={service.id} className="scroll-service-copy">
            <img className="scroll-service-mobile-image" src={`/services/${service.id}.webp`}
              width={1200} height={1600} loading="lazy" alt={`${service.name} visual example`} />
            <div className="scroll-service-content">
              <span className="eyebrow">0{index + 1} / 05</span>
              <h2>{service.name}</h2>
              <p>{service.description}</p>
              <dl>
                <div><dt>Timing</dt><dd>{serviceDetails[index].timing}</dd></div>
                <div><dt>Built with</dt><dd>{service.tools}</dd></div>
              </dl>
              <ul>{serviceDetails[index].items.map(item => <li key={item}>{item}</li>)}</ul>
              <Link className="scroll-service-action" href="/contact/">Ask about {service.name.toLowerCase()}<span><ArrowRight size={18} /></span></Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
