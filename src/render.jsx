import React from 'react';
import { renderToString } from 'react-dom/server';
import { writeFileSync } from 'node:fs';
import { Site } from './site';
import pages from './pages.json';

function escape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
}

for (const [page, { title, description, content }] of Object.entries(pages)) {
  const markup = renderToString(<Site page={page} content={content} />);
  writeFileSync(page, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}"><meta name="theme-color" content="#150e21">
<link rel="icon" href="assets/icon.png"><link rel="stylesheet" href="assets/site.css">
${content ? '' : '<script defer src="assets/site.js"></script>'}
</head><body><div id="root" data-page="${page}">${markup}</div></body></html>\n`);
}
