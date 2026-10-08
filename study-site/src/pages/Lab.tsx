import React from 'react';
import ChapterPage from '../components/ChapterPage';
import content from '../content/lab.md?raw';
import viz from '../components/viz/lab';
import { chapters } from '../data/chapters';

const meta = chapters.find((c) => c.id === 'lab')!;

const Lab: React.FC = () => <ChapterPage title={meta.title} subtitle={meta.subtitle} content={content} viz={viz} />;

export default Lab;
