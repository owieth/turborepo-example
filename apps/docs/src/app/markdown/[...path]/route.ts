import { markdown } from '@/lib/source';

export const dynamicParams = false;

export async function generateStaticParams() {
  const files = await markdown.files();
  return files
    .filter(file => file.startsWith('/docs'))
    .map(file => ({ path: file.slice(1).split('/') }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const response = await markdown.serve(`/${path.join('/')}`);
  return response ?? new Response(null, { status: 404 });
}
