import { LibraryArchitecture } from '@/app/types';
import { architectureTemplates } from './templates';

const findTemplate = (id: string) => {
  const t = architectureTemplates.find((x) => x.id === id);
  if (!t) throw new Error(`Template not found: ${id}`);
  return t;
};

export const libraryArchitectures: LibraryArchitecture[] = [
  {
    id: 'lib-1',
    name: 'Production Netflix Setup with Multi-Region CDN',
    author: 'alex_architect',
    description: 'An optimized deployment model of Netflix showing regional Open Connect CDN edge caching, video ingestion pipeline, and caching strategies.',
    tags: ['Streaming', 'High Availability', 'CDN', 'AWS'],
    likes: 1250,
    forks: 340,
    createdAt: '2026-03-12T10:00:00Z',
    template: findTemplate('netflix'),
  },
  {
    id: 'lib-2',
    name: 'YouTube Scale Transcoding Pipeline',
    author: 'video_expert',
    description: 'Deep dive into YouTube\'s video upload processing showing chunked uploads, transcoding worker queues, and search metadata indexing.',
    tags: ['Video Processing', 'Message Queues', 'Elasticsearch'],
    likes: 980,
    forks: 215,
    createdAt: '2026-04-05T14:30:00Z',
    template: findTemplate('youtube'),
  },
  {
    id: 'lib-3',
    name: 'Instagram Feed generation using Pre-computed Redis Cache',
    author: 'system_guru',
    description: 'A study on scaling timelines. Showcases the write path (uploading photos) and the read path (fetching feeds from Redis caches).',
    tags: ['Caching', 'Feed Generation', 'Scale', 'Redis'],
    likes: 1890,
    forks: 412,
    createdAt: '2026-04-20T08:15:00Z',
    template: findTemplate('instagram'),
  },
  {
    id: 'lib-4',
    name: 'Low-latency WhatsApp Connection Handler',
    author: 'network_wiz',
    description: 'An architectural design for real-time messaging handling 10M concurrent WebSockets, offline fallback delivery queues, and presence indicators.',
    tags: ['WebSockets', 'Real-time', 'NoSQL', 'Presence'],
    likes: 1420,
    forks: 310,
    createdAt: '2026-05-01T11:45:00Z',
    template: findTemplate('whatsapp'),
  },
  {
    id: 'lib-5',
    name: 'Geospatial Uber Matching Architecture',
    author: 'spatial_dev',
    description: 'How Uber matches riders and drivers. Displays how live GPS coordinates stream into Redis Geo caches and trigger matchmaking.',
    tags: ['Geospatial', 'Redis Geo', 'Real-time', 'Matchmaking'],
    likes: 1670,
    forks: 395,
    createdAt: '2026-05-15T16:20:00Z',
    template: findTemplate('uber'),
  },
  {
    id: 'lib-6',
    name: 'High-Volume Twitter Fanout Timeline Generator',
    author: 'scalability_pro',
    description: 'Visualizing Twitter\'s push-based write fanout model where tweet IDs are broadcasted to active followers Redis timeline keys.',
    tags: ['Write Fanout', 'Social Media', 'Redis', 'High Throughput'],
    likes: 2100,
    forks: 490,
    createdAt: '2026-05-25T09:10:00Z',
    template: findTemplate('twitter'),
  },
];
