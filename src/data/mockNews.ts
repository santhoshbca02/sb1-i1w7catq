export interface Article {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  imageUrl: string;
  category: string;
  readTime: number;
  isBookmarked?: boolean;
}

export const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Revolutionary AI System Breaks New Ground in Medical Diagnostics',
    summary: 'Scientists have developed an advanced AI system that can diagnose rare diseases with 95% accuracy, potentially revolutionizing healthcare and saving countless lives through early detection.',
    source: 'TechNews Today',
    publishedAt: '2025-01-09T10:30:00Z',
    imageUrl: 'https://images.pexels.com/photos/5726794/pexels-photo-5726794.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'technology',
    readTime: 4,
    isBookmarked: false,
  },
  {
    id: '2',
    title: 'Global Climate Summit Reaches Historic Agreement on Carbon Reduction',
    summary: 'World leaders have signed a groundbreaking accord to cut carbon emissions by 50% within the next decade, marking a significant milestone in the fight against climate change.',
    source: 'Environmental Report',
    publishedAt: '2025-01-09T08:15:00Z',
    imageUrl: 'https://images.pexels.com/photos/2850287/pexels-photo-2850287.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'trending',
    readTime: 6,
    isBookmarked: true,
  },
  {
    id: '3',
    title: 'Major Tech Companies Report Record Q4 Earnings Despite Market Volatility',
    summary: 'Leading technology firms have exceeded expectations with robust quarterly results, driven by strong demand for cloud services and artificial intelligence solutions.',
    source: 'Business Weekly',
    publishedAt: '2025-01-09T07:45:00Z',
    imageUrl: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'business',
    readTime: 5,
    isBookmarked: false,
  },
  {
    id: '4',
    title: 'Breakthrough in Quantum Computing Brings Us Closer to Practical Applications',
    summary: 'Researchers have achieved a major milestone in quantum error correction, paving the way for more stable and practical quantum computers in various industries.',
    source: 'Science Today',
    publishedAt: '2025-01-09T06:20:00Z',
    imageUrl: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'science',
    readTime: 7,
    isBookmarked: false,
  },
  {
    id: '5',
    title: 'Olympic Athletes Showcase Incredible Performances in Winter Championships',
    summary: 'The winter sports season has been marked by record-breaking performances and inspiring stories of determination from athletes around the globe.',
    source: 'Sports Central',
    publishedAt: '2025-01-09T05:00:00Z',
    imageUrl: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'sports',
    readTime: 3,
    isBookmarked: false,
  },
  {
    id: '6',
    title: 'New Study Reveals Benefits of Mediterranean Diet for Brain Health',
    summary: 'A comprehensive 10-year study shows that following a Mediterranean diet can significantly reduce the risk of cognitive decline and improve memory function in older adults.',
    source: 'Health & Wellness',
    publishedAt: '2025-01-09T04:30:00Z',
    imageUrl: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'health',
    readTime: 4,
    isBookmarked: false,
  },
  {
    id: '7',
    title: 'Space Mission Successfully Captures First Images of Distant Exoplanet',
    summary: 'NASA\'s latest space telescope has transmitted stunning high-resolution images of a potentially habitable exoplanet, opening new possibilities for space exploration.',
    source: 'Space Explorer',
    publishedAt: '2025-01-09T03:15:00Z',
    imageUrl: 'https://images.pexels.com/photos/2159/flight-sky-earth-space.jpg?auto=compress&cs=tinysrgb&w=800',
    category: 'science',
    readTime: 5,
    isBookmarked: true,
  },
  {
    id: '8',
    title: 'Cryptocurrency Market Shows Signs of Recovery After Recent Volatility',
    summary: 'Digital currencies are experiencing a rebound as institutional investors show renewed confidence, with Bitcoin and Ethereum leading the recovery trend.',
    source: 'Crypto News',
    publishedAt: '2025-01-09T02:45:00Z',
    imageUrl: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'business',
    readTime: 4,
    isBookmarked: false,
  },
];