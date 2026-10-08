import React from 'react';
import ChapterPage from '../components/ChapterPage';
import content from '../content/ch5.md?raw';
import viz from '../components/viz/ch5';
import { chapters } from '../data/chapters';

const meta = chapters.find((c) => c.id === 'ch5')!;

const Chapter5: React.FC = () => <ChapterPage title={meta.title} subtitle={meta.subtitle} content={content} viz={viz} />;

export default Chapter5;
