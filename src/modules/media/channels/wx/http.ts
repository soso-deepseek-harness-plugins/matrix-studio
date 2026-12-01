/**
 * WeChat and public-page reads go through this port.
 * The URL that carries an AppSecret is never copied into an error or a work file.
 */

export interface WxResponse {
  status: number
  text: string
}

export interface WxHttp {
  get(url: string): Promise<WxResponse>
  postJson(url: string, body: unknown): Promise<WxResponse>
  postForm(url: string, form: FormData): Promise<WxResponse>
}

export function parseJson(text: string): unknown {
  try {
    return JSON.parse(text) as unknown
  } catch {
    return undefined
  }
}

/** Uses the global fetch at call time so tests can replace it. */
export function createFetchHttp(): WxHttp {
  return {
    async get(url) {
      const response = await globalThis.fetch(url, { method: 'GET' })
      return { status: response.status, text: await response.text() }
    },
    async postJson(url, body) {
      const response = await globalThis.fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      })
      return { status: response.status, text: await response.text() }
    },
    async postForm(url, form) {
      const response = await globalThis.fetch(url, { method: 'POST', body: form })
      return { status: response.status, text: await response.text() }
    },
  }
}
