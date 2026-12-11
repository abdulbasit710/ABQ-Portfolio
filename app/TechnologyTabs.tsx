'use client';

import { useRef, useState } from 'react';
import { Atom, PanelsTopLeft, Server, Code2, Sparkles, Figma, Image, Database } from 'lucide-react';
import { projects, technologies, technologyCategories } from '../content';
import './technology-tabs.css';

const icons = [Atom, PanelsTopLeft, PanelsTopLeft, Server, Code2, Sparkles, Figma, Image, Database];

export default function TechnologyTabs() {
  const [selected, setSelected] = useState('All');
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  return (
    <section id="technologies" className="technology-section" aria-labelledby="technology-title">
      <div className="technology-heading">
        <h2 id="technology-title">The right tools<br />for your next idea.</h2>
        <div>
          <p>From the first Figma layout to a live website, I choose the tools that fit your goals and the way you work.</p>
          <div className="technology-tabs" role="tablist" aria-label="Explore technologies by project type">
            {technologyCategories.map((category, index) => (
              <button key={category} ref={element => { buttons.current[index] = element; }}
                role="tab" id={`tech-tab-${index}`} aria-controls="technology-panel"
                aria-selected={selected === category} tabIndex={selected === category ? 0 : -1}
                onClick={() => setSelected(category)}
                onKeyDown={event => {
                  let next = index;
                  if (event.key === 'ArrowRight') next = (index + 1) % technologyCategories.length;
                  else if (event.key === 'ArrowLeft') next = (index - 1 + technologyCategories.length) % technologyCategories.length;
                  else if (event.key === 'Home') next = 0;
                  else if (event.key === 'End') next = technologyCategories.length - 1;
                  else return;
                  event.preventDefault();
                  setSelected(technologyCategories[next]);
                  buttons.current[next]?.focus();
                }}>{category}</button>
            ))}
          </div>
        </div>
      </div>
      <div id="technology-panel" role="tabpanel" aria-labelledby={`tech-tab-${technologyCategories.indexOf(selected)}`}>
        {technologies.map((technology, index) => {
          const Icon = icons[index];
          const relevant = selected === 'All' || technology.categories.includes(selected);
          const count = technology.platform ? projects.filter(project => project.platform === technology.platform).length : 0;
          return (
            <div key={technology.name} className="technology-row" data-relevant={relevant}>
              <div className="technology-name"><Icon size={27} strokeWidth={1.7} aria-hidden="true" /><h3>{technology.name}</h3></div>
              <p>{technology.description}</p>
              <span className="technology-detail">{count ? `${count} in the portfolio` : technology.practice}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

