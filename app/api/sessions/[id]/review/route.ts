import { NextResponse } from 'next/server';

import { markSessionReviewed } from '@/lib/db/sessions';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function PATCH(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!UUID_RE.test(id)) {
    return errorResponse('Identificador inválido.', 400);
  }

  try {
    await markSessionReviewed(id);
    return NextResponse.json({ ok: true });
  } catch {
    return errorResponse('Não foi possível atualizar a sessão.', 500);
  }
}
