import React from 'react';
import ChapterPage from '../components/ChapterPage';
import content from '../content/ch1.md?raw';
import viz from '../components/viz/ch1';
import { chapters } from '../data/chapters';

const meta = chapters.find((c) => c.id === 'ch1')!;

const Chapter1: React.FC = () => <ChapterPage title={meta.title} subtitle={meta.subtitle} content={content} viz={viz} />;

export default Chapter1;
