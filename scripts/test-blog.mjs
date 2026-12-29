import { onRequestPost, onRequestGet } from '../functions/api/blog/index.js';
import assert from 'node:assert/strict';
let row;
const db = { prepare(sql) { return { bind(...values) { return { async run() { row = values; }, async all() { return { results: [] }; } }; } }; } };
const env = { BLOG_DB: db, BLOG_API_TOKEN: 'test-secret' };
const request = (token, body) => new Request('https://example.com/api/blog', { method:'POST', headers:{Authorization:`Bearer ${token}`, 'Content-Type':'application/json'}, body:JSON.stringify(body) });
const valid = {slug:'test-post',title:'Test',category:'News',excerpt:'Summary',content:'## A section\n\nA **formatted** paragraph.',imageUrl:'https://example.com/a.jpg',imageAlt:'Cover',imageCaption:'Cover image caption'};
assert.equal((await onRequestPost({ request: request('wrong', valid), env })).status, 401);
assert.equal((await onRequestPost({ request: request('test-secret', {...valid,imageUrl:'javascript:alert(1)'}), env })).status, 400);
assert.equal((await onRequestPost({ request: request('test-secret', {...valid,imageUrl:'',imageCaption:'No image attached'}), env })).status, 400);
assert.equal((await onRequestPost({ request: request('test-secret', valid), env })).status, 200);
assert.equal(row[0], 'test-post');
assert.equal(row[7], 'Cover image caption');
assert.equal((await onRequestGet({env:{}})).status, 200);
assert.equal((await onRequestGet({env})).status, 200);
console.log('Blog API checks passed');

