import { NextResponse } from 'next/server';
import { getAllFilesSortedById } from '@/lib/data';

export async function GET() {
  const recentFiles = getAllFilesSortedById();
  return NextResponse.json(recentFiles.slice(0, 10)); // Top 10 recent files
}
