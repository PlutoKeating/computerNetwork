import React from 'react';
import ChapterPage from '../components/ChapterPage';
import content from '../content/ch6.md?raw';
import viz from '../components/viz/ch6';
import { chapters } from '../data/chapters';

const meta = chapters.find((c) => c.id === 'ch6')!;

const Chapter6: React.FC = () => <ChapterPage title={meta.title} subtitle={meta.subtitle} content={content} viz={viz} />;

export default Chapter6;
