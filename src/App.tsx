import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize } from 'lucide-react';

import Slide01Cover from './slides/Slide01Cover';
import Slide02TableOfContents from './slides/Slide02TableOfContents';
import Slide03Introduction from './slides/Slide03Introduction';
import Slide04Goals from './slides/Slide04Goals';
import Slide05Scope from './slides/Slide05Scope';
import Slide06EntraID from './slides/Slide06EntraID';
import Slide07License from './slides/Slide07License';
import Slide08ZeroTrust from './slides/Slide08ZeroTrust';
import Slide09Comparison from './slides/Slide09Comparison';
import Slide10AuthConcepts from './slides/Slide10AuthConcepts';
import Slide11CAandRBAC from './slides/Slide11CAandRBAC';
import Slide12UMTERS from './slides/Slide12UMTERS';
import Slide13UsersRoles from './slides/Slide13UsersRoles';
import Slide14Architecture from './slides/Slide14Architecture';
import Slide15AuthFlow from './slides/Slide15AuthFlow';
import Slide16Groups from './slides/Slide16Groups';
import Slide17CAPolicies from './slides/Slide17CAPolicies';
import Slide18RBACDesign from './slides/Slide18RBACDesign';
import Slide19B2B from './slides/Slide19B2B';
import Slide20Ch4Intro from './slides/Slide20Ch4Intro';
import Slide21CreateTenant from './slides/Slide21CreateTenant';
import Slide22UsersGroupsImpl from './slides/Slide22UsersGroupsImpl';
import Slide23MFAImpl from './slides/Slide23MFAImpl';
import Slide24CAImpl from './slides/Slide24CAImpl';
import Slide25RBACImpl from './slides/Slide25RBACImpl';
import Slide26Testing from './slides/Slide26Testing';
import Slide27Conclusion from './slides/Slide27Conclusion';

const slides = [
  Slide01Cover,
  Slide02TableOfContents,
  Slide03Introduction,
  Slide04Goals,
  Slide05Scope,
  Slide06EntraID,
  Slide07License,
  Slide08ZeroTrust,
  Slide09Comparison,
  Slide10AuthConcepts,
  Slide11CAandRBAC,
  Slide12UMTERS,
  Slide13UsersRoles,
  Slide14Architecture,
  Slide15AuthFlow,
  Slide16Groups,
  Slide17CAPolicies,
  Slide18RBACDesign,
  Slide19B2B,
  Slide20Ch4Intro,
  Slide21CreateTenant,
  Slide22UsersGroupsImpl,
  Slide23MFAImpl,
  Slide24CAImpl,
  Slide25RBACImpl,
  Slide26Testing,
  Slide27Conclusion,
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'Enter') {
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);


  return (
    <div className="presentation">
      {slides.map((SlideComponent, index) => {
        let className = 'slide-wrapper';
        if (index === currentSlide) className += ' active';
        else if (index < currentSlide) className += ' exit-left';

        return (
          <div key={index} className={className}>
            {Math.abs(currentSlide - index) <= 2 && (
              <SlideComponent slideNumber={index + 1} totalSlides={slides.length} />
            )}
          </div>
        );
      })}

      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>

      <div className="nav-controls">
        <button className="nav-btn" onClick={prevSlide} disabled={currentSlide === 0}>
          <ChevronLeft />
        </button>
        <div className="slide-counter">
          {currentSlide + 1} / {slides.length}
        </div>
        <button className="nav-btn" onClick={nextSlide} disabled={currentSlide === slides.length - 1}>
          <ChevronRight />
        </button>
        <div style={{ width: 1, height: 16, background: 'var(--border-2)', margin: '0 4px' }} />
        <button className="nav-btn" onClick={toggleFullscreen} title="Toggle Fullscreen">
          <Maximize size={14} />
        </button>
      </div>

      <div className="keyboard-hint">
        Use <span className="key">←</span> <span className="key">→</span> or <span className="key">Space</span> to navigate
      </div>
    </div>
  );
}

export default App;
