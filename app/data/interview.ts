import { InterviewChallenge } from '@/app/types';

export const interviewChallenges: InterviewChallenge[] = [
  {
    id: 'netflix-challenge',
    title: 'Design Netflix Video Streaming Platform',
    description: 'Create a system architecture that can support high-definition video streaming to over 200 million users globally. The system must scale dynamically, convert uploaded files to multiple video qualities (transcoding), and stream them without buffering.',
    difficulty: 'hard',
    timeLimit: 45,
    hints: [
      'Think about decoupling the control plane (user authentication, search, homepage) from the data plane (video streaming).',
      'How do you avoid latency when streaming video to a user in Australia vs. New York? Use a Content Delivery Network (CDN).',
      'Raw uploaded video files are too large. You need a transcoding service to convert them into multiple resolutions (1080p, 720p, 480p) and formats.',
      'Cassandra is highly scalable for write-heavy actions like viewing history tracking.'
    ],
    referenceArchitectureId: 'netflix',
    evaluationCriteria: [
      'Includes a Client or Mobile App node to initiate traffic.',
      'Includes a Load Balancer or API Gateway to secure and balance API requests.',
      'Uses a CDN (Content Delivery Network) for edge video delivery.',
      'Uses Object Storage (like S3) to host raw/processed video files.',
      'Includes a Transcoding service connected to storage or queues.'
    ]
  },
  {
    id: 'youtube-challenge',
    title: 'Design YouTube Video Sharing Hub',
    description: 'Design a system that allows users to upload, watch, and search for videos. The system should process massive file uploads concurrently, transcode them in the background, and provide instant search capabilities.',
    difficulty: 'hard',
    timeLimit: 40,
    hints: [
      'Decouple upload handling from the transcoding pipeline using a Message Queue (like Kafka or SQS).',
      'Store metadata like video title, author, views, and comments in a relational database for consistency.',
      'Use a Search Engine (like Elasticsearch) to index video titles and tags for fast, fuzzy query matching.'
    ],
    referenceArchitectureId: 'youtube',
    evaluationCriteria: [
      'Has an Upload Service to handle client multipart uploads.',
      'Uses a Message Queue to offload heavy transcode jobs asynchronously.',
      'Uses a Search Engine (Elasticsearch) to handle queries.',
      'Connects client to a CDN for high-speed playback.'
    ]
  },
  {
    id: 'instagram-challenge',
    title: 'Design Instagram Image Feed & Sharing',
    description: 'Create an architecture that handles high-throughput photo uploads, generates user feeds in real-time, and lets users search/follow others.',
    difficulty: 'medium',
    timeLimit: 30,
    hints: [
      'When a user posts a photo, it should be uploaded to Object Storage and its metadata saved in SQL.',
      'Pre-generating feeds in-memory using a Redis cache results in much lower latency than building them on-the-fly.',
      'Use a CDN to serve image files globally.'
    ],
    referenceArchitectureId: 'instagram',
    evaluationCriteria: [
      'Includes an API Gateway or Load Balancer for endpoints.',
      'Has an Image Upload Service writing to Object Storage.',
      'Uses a Redis Cache to speed up timeline / feed retrieval.',
      'Includes a relational SQL Database for storing follower/relations data.'
    ]
  },
  {
    id: 'whatsapp-challenge',
    title: 'Design WhatsApp Real-time Chat',
    description: 'Build a low-latency chat system that supports instant message delivery, offline message buffering, and user presence tracking (online/offline status).',
    difficulty: 'medium',
    timeLimit: 30,
    hints: [
      'Clients need persistent WebSocket connections to chat servers to push messages instantly.',
      'Use Redis to track online/offline presence because status changes frequently.',
      'If a user is offline, buffer their messages in a queue and store them in a persistent NoSQL store.'
    ],
    referenceArchitectureId: 'whatsapp',
    evaluationCriteria: [
      'Uses WebSockets or long-lived connections for bidirectional communication.',
      'Uses a Cache (Redis) to maintain user online/offline presence.',
      'Uses a Message Queue or NoSQL store to hold offline messages.',
      'Features a mobile client representation.'
    ]
  },
  {
    id: 'uber-challenge',
    title: 'Design Uber Ride Dispatching',
    description: 'Design a system that tracks driver GPS coordinates in real-time, displays nearby drivers on a rider app, and matches riders with drivers within seconds.',
    difficulty: 'hard',
    timeLimit: 45,
    hints: [
      'Drivers send GPS updates every 4 seconds. Cache these active locations in a fast in-memory store (Redis).',
      'Use a Geospatial indexing algorithm (like Quadtrees, Google S2, or Uber H3) to search for coordinates.',
      'Separate ride dispatching (geospatial match) from billing and receipts using a message queue.'
    ],
    referenceArchitectureId: 'uber',
    evaluationCriteria: [
      'Includes both Rider and Driver mobile client nodes.',
      'Has a Geospatial matching service.',
      'Uses Redis cache for storing frequently updated location coordinates.',
      'Uses a Message Queue to trigger transactional billing.'
    ]
  },
  {
    id: 'amazon-challenge',
    title: 'Design Amazon E-Commerce Checkout',
    description: 'Design a highly available shopping cart and checkout architecture. It must prevent double-ordering, manage inventory updates, and keep order records safely.',
    difficulty: 'hard',
    timeLimit: 35,
    hints: [
      'Ensure checkout writes are wrapped in ACID database transactions in an SQL store.',
      'Decouple fulfillment (warehouses, shipping) from the checkout path using a message queue.',
      'Cache catalog items globally on CDNs, and use Elasticsearch for product searches.'
    ],
    referenceArchitectureId: 'amazon',
    evaluationCriteria: [
      'Uses an API Gateway to orchestrate services.',
      'Uses an SQL Database to maintain transactional integrity (order records).',
      'Decouples shipping/warehousing asynchronously with a Message Queue.',
      'Includes a search service or database.'
    ]
  },
  {
    id: 'spotify-challenge',
    title: 'Design Spotify Music Player',
    description: 'Design a music player that streams audio files smoothly and loads user playlists in milliseconds.',
    difficulty: 'medium',
    timeLimit: 30,
    hints: [
      'Audio files are static. Host them in Object Storage (S3) and cache them in a CDN.',
      'Cache popular playlists in Redis to avoid database lookups.',
      'Keep metadata (song names, artist details) in a Cassandra database for high availability.'
    ],
    referenceArchitectureId: 'spotify',
    evaluationCriteria: [
      'Serves music tracks through a CDN.',
      'Stores audio files in Object Storage.',
      'Uses a cache layer (Redis) for playlists.'
    ]
  },
  {
    id: 'twitter-challenge',
    title: 'Design Twitter Feed Generation',
    description: 'Design a system that generates a user homepage timeline showing tweets from people they follow. The system must handle heavy write traffic (celebrities tweeting) and read traffic.',
    difficulty: 'hard',
    timeLimit: 40,
    hints: [
      'Use a Fanout queue to push tweet IDs to followers cache timelines.',
      'Store pre-computed user home timelines in Redis for ultra-fast reading.',
      'Relational database clusters hold raw tweet contents.'
    ],
    referenceArchitectureId: 'twitter',
    evaluationCriteria: [
      'Features a Message Queue for decoupling timeline updates.',
      'Has a Fanout worker or service.',
      'Stores active timeline indexes in a Cache (Redis) store.',
      'Saves persistent tweet entries in an SQL/NoSQL Database.'
    ]
  }
];
