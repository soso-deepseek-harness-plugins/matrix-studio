/**
 * Draft write uploads the user's cover, then adds one draft.
 * No cover means no request. The draft id is the only value kept on the work.
 */
import { createBlock } from '../../../../shared/work.js';
import { parseJson } from './http.js';
import { explainWechatError } from './probe.js';
import { normalizeSourceUrl } from './settings.js';
const ADD_MATERIAL_URL = 'https://api.weixin.qq.com/cgi-bin/material/add_material';
const ADD_DRAFT_URL = 'https://api.weixin.qq.com/cgi-bin/draft/add';
export function articleFields(work) {
    const title = (work.blocks.find(block => block.kind === 'title')?.text ?? work.title).trim();
    const digest = (work.blocks.find(block => block.kind === 'digest')?.text ?? '').trim();
    const paragraphs = work.blocks
        .filter(block => block.kind === 'paragraph')
        .map(block => block.text.trim())
        .filter(text => text.length > 0);
    if (title.length === 0 || paragraphs.length === 0)
        return undefined;
    return {
        title,
        digest,
        content: paragraphs.map(paragraph => `<p>${escapeHtml(paragraph)}</p>`).join(''),
    };
}
/**
 * The article override wins, then a source block on the work, then the channel default.
 * A value that is not an http(s) URL is skipped.
 */
export function resolveSourceUrl(work, override, settings) {
    const fromOverride = normalizeSourceUrl(override);
    if (fromOverride.length > 0)
        return fromOverride;
    const fromBlock = normalizeSourceUrl(work.blocks.find(block => block.kind === 'source')?.text ?? '');
    if (fromBlock.length > 0)
        return fromBlock;
    return settings.contentSourceUrl;
}
/** Remember the URL typed for this article. An empty URL leaves the blocks alone. */
export function withSourceUrl(work, url) {
    const next = normalizeSourceUrl(url);
    if (next.length === 0)
        return work;
    const existing = work.blocks.find(block => block.kind === 'source');
    if (existing !== undefined && existing.text === next)
        return work;
    const blocks = existing !== undefined
        ? work.blocks.map(block => block.id === existing.id ? { ...block, text: next } : { ...block })
        : [...work.blocks.map(block => ({ ...block })), createBlock('source', 'source', next)];
    return {
        ...work,
        blocks,
        evidence: work.evidence.map(item => ({ ...item })),
    };
}
export function coverFromPayload(value) {
    if (value === null || typeof value !== 'object' || Array.isArray(value))
        return undefined;
    const raw = value;
    if (raw.mime !== 'image/jpeg' && raw.mime !== 'image/png')
        return undefined;
    if (typeof raw.base64 !== 'string' || raw.base64.length === 0)
        return undefined;
    if (typeof raw.filename !== 'string' || raw.filename.trim().length === 0)
        return undefined;
    const bytes = Buffer.from(raw.base64, 'base64');
    if (bytes.length === 0 || bytes.length > 2_000_000)
        return undefined;
    const filename = raw.filename.trim().replace(/[^\w.-]+/g, '');
    return {
        filename: filename.length > 0 ? filename.slice(0, 80) : 'cover.jpg',
        mime: raw.mime,
        bytes,
    };
}
export async function uploadCover(http, accessToken, cover) {
    const form = new FormData();
    form.append('media', new Blob([Buffer.from(cover.bytes)], { type: cover.mime }), cover.filename);
    let body;
    try {
        const response = await http.postForm(`${ADD_MATERIAL_URL}?access_token=${encodeURIComponent(accessToken)}&type=image`, form);
        body = parseJson(response.text);
    }
    catch {
        return { ok: false, code: 'network' };
    }
    return mediaIdFrom(body);
}
export async function addDraft(http, accessToken, fields, thumbMediaId, options) {
    const openComment = options.openComment;
    const payload = {
        articles: [{
                article_type: 'news',
                title: fields.title,
                ...(options.author.length > 0 ? { author: options.author } : {}),
                digest: fields.digest,
                content: fields.content,
                content_source_url: options.contentSourceUrl,
                thumb_media_id: thumbMediaId,
                need_open_comment: openComment ? 1 : 0,
                only_fans_can_comment: openComment && options.fansOnlyComment ? 1 : 0,
            }],
    };
    let body;
    try {
        const response = await http.postJson(`${ADD_DRAFT_URL}?access_token=${encodeURIComponent(accessToken)}`, payload);
        body = parseJson(response.text);
    }
    catch {
        return { ok: false, code: 'network' };
    }
    return mediaIdFrom(body);
}
function mediaIdFrom(body) {
    const record = asRecord(body);
    const mediaId = typeof record?.media_id === 'string' ? record.media_id.trim() : '';
    const errcode = typeof record?.errcode === 'number' ? record.errcode : undefined;
    if (mediaId.length > 0 && (errcode === undefined || errcode === 0)) {
        return { ok: true, mediaId, draftId: mediaId };
    }
    if (record === undefined)
        return { ok: false, code: 'network' };
    const errmsg = typeof record.errmsg === 'string' ? record.errmsg : '';
    const explained = explainWechatError(errcode ?? -1, errmsg);
    return { ok: false, ...explained };
}
function asRecord(value) {
    if (value === null || typeof value !== 'object' || Array.isArray(value))
        return undefined;
    return value;
}
function escapeHtml(value) {
    return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
}
//# sourceMappingURL=draft.js.map