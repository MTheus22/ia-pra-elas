import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

import { createSession } from '@/lib/db/sessions';
import { createSessionPayloadSchema } from '@/lib/validations';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = createSessionPayloadSchema.parse(body);
    const id = await createSession(payload);

    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return errorResponse('JSON inválido.', 400);
    }

    if (error instanceof ZodError) {
      return errorResponse(error.issues[0]?.message ?? 'Payload inválido.', 400);
    }

    return errorResponse('Não foi possível salvar a sessão.', 500);
  }
}