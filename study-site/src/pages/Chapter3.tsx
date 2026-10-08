import React from 'react';
import ChapterPage from '../components/ChapterPage';
import content from '../content/ch3.md?raw';
import viz from '../components/viz/ch3';
import { chapters } from '../data/chapters';

const meta = chapters.find((c) => c.id === 'ch3')!;

const Chapter3: React.FC = () => <ChapterPage title={meta.title} subtitle={meta.subtitle} content={content} viz={viz} />;

export default Chapter3;
