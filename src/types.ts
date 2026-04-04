export interface SlideProps {
  slideNumber: number;
  totalSlides: number;
}

export type ChapterType = 'cover' | 'toc' | 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'end';

export interface SlideConfig {
  id: number;
  component: React.ComponentType<SlideProps>;
  title: string;
  chapter: ChapterType;
}
