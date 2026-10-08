import React from 'react';
import ChapterPage from '../components/ChapterPage';
import content from '../content/overview.md?raw';
import { chapters } from '../data/chapters';

const meta = chapters.find((c) => c.id === 'overview')!;

const Overview: React.FC = () => <ChapterPage title={meta.title} subtitle={meta.subtitle} content={content} />;

export default Overview;
