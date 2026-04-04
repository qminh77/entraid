import React from 'react';
import type { ChapterType, SlideProps } from '../types';

interface SlideLayoutProps extends SlideProps {
  chapter: ChapterType;
  chapterLabel: string;
  children: React.ReactNode;
  scrollable?: boolean;
}

const chapterColors: Record<ChapterType, string> = {
  cover: 'cover',
  toc: 'toc',
  ch1: 'ch1',
  ch2: 'ch2',
  ch3: 'ch3',
  ch4: 'ch4',
  end: 'end',
};

const SlideLayout: React.FC<SlideLayoutProps> = ({
  chapter,
  chapterLabel,
  slideNumber,
  totalSlides,
  children,
  scrollable = false,
}) => {
  const className = chapterColors[chapter];

  return (
    <div className="slide">
      <div className="slide-header">
        <span className={`chapter-badge ${className}`}>{chapterLabel}</span>
        <div className="slide-header-divider" />
        <span className="slide-number-badge">{slideNumber} / {totalSlides}</span>
      </div>
      {scrollable ? (
        <div className="slide-content-scroll">{children}</div>
      ) : (
        <div className="slide-content">{children}</div>
      )}
    </div>
  );
};

export default SlideLayout;
