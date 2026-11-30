/**
 * Cloudflare Pages Edge Proxy: POST /api/contact
 * Reads NEXSORA_PUBLIC_API_KEY from Cloudflare Pages Secrets and proxies
 * lead inquiries to https://nexsora-backend.vercel.app/api/contact.
 */

const UPSTREAM_CONTACT_URL = 'https://nexsora-backend.vercel.app/api/contact';
const DEFAULT_PUBLIC_KEY = 'a03353221674_nx_live_public';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-NEXSORA-KEY',
};

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  });
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function onRequestPost(context) {
  try {
    const contentType = context.request.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return jsonResponse({ success: false, error: 'Expected application/json payload.' }, 400);
    }

    const rawBody = await context.request.text();
    const apiKey = String((context.env && context.env.NEXSORA_PUBLIC_API_KEY) || DEFAULT_PUBLIC_KEY).trim();
    const clientIp = context.request.headers.get('CF-Connecting-IP') || '';

    const upstreamRes = await fetch(UPSTREAM_CONTACT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-NEXSORA-KEY': apiKey,
        'X-Forwarded-For': clientIp,
        'User-Agent': 'NEXSORA-Cloudflare-Edge/2.0',
      },
      body: rawBody,
    });

    const upstreamText = await upstreamRes.text();
    return new Response(upstreamText, {
      status: upstreamRes.status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        ...CORS_HEADERS,
      },
    });
  } catch (err) {
    return jsonResponse(
      {
        success: false,
        error: 'Unable to reach our inquiry server right now. Please try again or email Connect@Nexsorasolution.com.',
      },
      502
    );
  }
}

export async function onRequest() {
  return jsonResponse({ success: false, error: 'Method not allowed.' }, 405);
}
