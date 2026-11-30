import { handleAvatarRequest } from '@/features/avatar-api/handler';

export const runtime = 'nodejs';

/**
 * Point d'entrée HTTP GET /api/avatar (SVG ou PNG déterministe).
 */
export async function GET(request: Request): Promise<Response> {
  return handleAvatarRequest(request);
}
