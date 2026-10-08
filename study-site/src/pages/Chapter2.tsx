import React from 'react';
import ChapterPage from '../components/ChapterPage';
import content from '../content/ch2.md?raw';
import viz from '../components/viz/ch2';
import { chapters } from '../data/chapters';

const meta = chapters.find((c) => c.id === 'ch2')!;

const Chapter2: React.FC = () => <ChapterPage title={meta.title} subtitle={meta.subtitle} content={content} viz={viz} />;

export default Chapter2;
