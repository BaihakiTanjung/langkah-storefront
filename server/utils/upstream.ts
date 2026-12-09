// Satu tempat untuk memanggil service internal. Timeout 5s dan pemetaan error
// ke `createError` supaya handler route tinggal `return upstream('catalog', ...)`.
// URL service hanya hidup di runtimeConfig (server-only) — tidak pernah masuk
// bundle client.
import type { H3Event } from 'h3';

const TIMEOUT_MS = 5000;

type Service = 'catalog' | 'cart' | 'order' | 'auth';

const paths: Record<Service, string> = {
  catalog: '/api/v1',
  cart: '/api/v1',
  order: '/api/v1',
  auth: '/api/v1',
};

/** Base URL + prefix versi, untuk handler yang butuh `proxyRequest` (butuh
 *  Set-Cookie apa adanya, jadi tidak bisa lewat `upstream`). */
export function serviceUrl(event: H3Event, service: Service): string {
  const config = useRuntimeConfig(event);
  const base = {
    catalog: config.catalogUrl,
    cart: config.cartUrl,
    order: config.orderUrl,
    auth: config.authUrl,
  }[service];
  return `${base}${paths[service]}`;
}

export interface UpstreamOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  /**
   * Kembalikan status HTTP upstream bersama body. Hanya dipakai endpoint yang
   * status-nya bermakna ke klien (POST /orders menjawab 201 saat membuat order
   * baru dan 200 saat idempotency key diputar ulang).
   */
  withStatus?: boolean;
}

export async function upstream<T>(event: H3Event, service: Service, path: string, opts: UpstreamOptions = {}): Promise<T> {
  const url = `${serviceUrl(event, service)}${path.startsWith('/') ? path : `/${path}`}`;
  try {
    const res = await $fetch.raw<T>(url, {
      method: opts.method ?? 'GET',
      body: opts.body as Record<string, unknown> | undefined,
      headers: { accept: 'application/json', ...opts.headers },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      retry: 0,
    });
    if (opts.withStatus) setResponseStatus(event, res.status);
    return res._data as T;
  } catch (err) {
    const e = err as { statusCode?: number; status?: number; data?: { error?: { code?: string; message?: string } } };
    const status = e.statusCode ?? e.status ?? 502;
    const code = e.data?.error?.code ?? 'UPSTREAM_ERROR';
    const message = e.data?.error?.message ?? 'layanan sedang tidak tersedia';
    throw createError({
      statusCode: status >= 400 && status < 600 ? status : 502,
      statusMessage: message,
      data: { code },
    });
  }
}
