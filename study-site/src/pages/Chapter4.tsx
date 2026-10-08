import React from 'react';
import ChapterPage from '../components/ChapterPage';
import content from '../content/ch4.md?raw';
import viz from '../components/viz/ch4';
import { chapters } from '../data/chapters';

const meta = chapters.find((c) => c.id === 'ch4')!;

const Chapter4: React.FC = () => <ChapterPage title={meta.title} subtitle={meta.subtitle} content={content} viz={viz} />;

export default Chapter4;
