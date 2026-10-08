import React from 'react';
import ChapterPage from '../components/ChapterPage';
import content from '../content/ch7.md?raw';
import viz from '../components/viz/ch7';
import { chapters } from '../data/chapters';

const meta = chapters.find((c) => c.id === 'ch7')!;

const Chapter7: React.FC = () => <ChapterPage title={meta.title} subtitle={meta.subtitle} content={content} viz={viz} />;

export default Chapter7;
