import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return { name: 'Dudu', short_name: 'Dudu', description: 'Voice-first income and expense tracker', start_url: '/', display: 'standalone', background_color: '#0f0c09', theme_color: '#0f0c09', icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }] };
}
