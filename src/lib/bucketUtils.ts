import { BucketType } from './mockData';

export function getBucketColor(bucket: BucketType): string {
  switch (bucket) {
    case 'CLOSED':
      return 'text-green-400 bg-green-400/10 border-green-400/20';
    case 'FRINGE':
      return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    case 'RED_FLAG':
      return 'text-red-400 bg-red-400/10 border-red-400/20';
    case 'DQ':
      return 'text-zinc-400 bg-zinc-800 border-zinc-600';
    case 'GENERAL':
      return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    default:
      return 'text-zinc-400 bg-zinc-800 border-zinc-600';
  }
}

export function getBucketLabel(bucket: BucketType): string {
  switch (bucket) {
    case 'CLOSED':
      return 'Closed';
    case 'FRINGE':
      return 'Fringe';
    case 'RED_FLAG':
      return 'Red Flag';
    case 'DQ':
      return 'DQ';
    case 'GENERAL':
      return 'General';
    default:
      return bucket;
  }
}

export function getBucketDot(bucket: BucketType): string {
  switch (bucket) {
    case 'CLOSED': return 'bg-green-400';
    case 'FRINGE': return 'bg-yellow-400';
    case 'RED_FLAG': return 'bg-red-400';
    case 'DQ': return 'bg-zinc-400';
    case 'GENERAL': return 'bg-blue-400';
    default: return 'bg-zinc-400';
  }
}
