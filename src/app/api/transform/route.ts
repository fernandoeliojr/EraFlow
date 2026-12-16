import { NextResponse } from 'next/server';
import Replicate from 'replicate';
import { supabase } from '@/lib/supabase/client';

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export async function POST(request: Request) {
  const REPLICATE_API_TOKEN = process.env.REPLICATE_API_TOKEN;
  if (!REPLICATE_API_TOKEN) {
    return NextResponse.json({ error: "Configuração do servidor de IA ausente." }, { status: 503 });
  }

  try {
    const body = await request.json();
    console.log("Body recebido:", body);
    const { userId, imageUrl, prompt } = body;

    // 1. Verificar limites do usuário no Supabase (apenas se URL estiver configurada)
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('tier, photo_count')
        .eq('id', userId)
        .single();

        if (profileError || !profile) {
            return NextResponse.json({ error: "Usuário não encontrado." }, { status: 401 });
        }

        const LIMITS = { free: 5, paid: 50 };
        const limit = profile.tier === 'paid' ? LIMITS.paid : LIMITS.free;

        if (profile.photo_count >= limit) {
            return NextResponse.json({ error: "Limite de fotos atingido. Faça upgrade." }, { status: 403 });
        }

        // Incrementar contador
        await supabase.from('profiles').update({ photo_count: profile.photo_count + 1 }).eq('id', userId);
    }

    // 2. Chamar IA (Replicate - SDXL)
    const prediction = await replicate.predictions.create({
      version: "77636e0539f992305a4150532298df71658b4793836798a6358390b14421469e", // SDXL version
      input: {
        prompt: prompt,
        image: imageUrl,
      },
    });

    return NextResponse.json({ id: prediction.id, status: prediction.status });
  } catch (error) {
    console.error("Erro na rota:", error);
    return NextResponse.json({ error: "Falha na chamada da IA." }, { status: 500 });
  }
}
