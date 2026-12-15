// Supabase (plan gratuito) pausa el proyecto tras una semana sin actividad y,
// mientras está pausado, crear o unirse a una sala falla con «Failed to
// fetch». Un cron de Vercel (vercel.json) llama aquí a diario: hace una
// lectura inofensiva en la base de datos para que cuente como actividad.
import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = async () => {
  const url = import.meta.env.PUBLIC_SUPABASE_URL;
  const key = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return new Response('Faltan las variables de Supabase', { status: 500 });

  try {
    const res = await fetch(`${url}/rest/v1/rpc/estado_sala`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_room_code: 'PING' }),
    });
    return new Response(`Supabase: ${res.status}`, { status: res.ok ? 200 : 502 });
  } catch (err) {
    return new Response(`Supabase no responde: ${String(err)}`, { status: 502 });
  }
};
