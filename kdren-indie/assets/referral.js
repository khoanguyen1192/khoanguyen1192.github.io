// Aggregate source labels for Apple campaign links. No user IDs, storage or background analytics.
(() => {
  const page = new URL(location.href);
  const sources = new Map([
    ['chatgpt.com','chat'], ['chat.openai.com','chat'],
    ['perplexity.ai','pplx'], ['www.perplexity.ai','pplx'],
    ['claude.ai','claude'], ['gemini.google.com','gemini'],
    ['copilot.microsoft.com','copilot'], ['bing.com','bing'], ['www.bing.com','bing'],
    ['www.google.com','google'], ['google.com','google'], ['www.google.co.uk','google'],
    ['www.google.ca','google'], ['www.google.com.au','google'], ['www.google.com.vn','google'],
    ['duckduckgo.com','ddg'], ['search.brave.com','brave'],
    ['youtube.com','yt'], ['www.youtube.com','yt'], ['m.youtube.com','yt'], ['youtu.be','yt'],
    ['tiktok.com','tt'], ['www.tiktok.com','tt'], ['www.facebook.com','fb'],
    ['m.facebook.com','fb'], ['l.facebook.com','fb'], ['facebook.com','fb'],
    ['www.threads.com','threads'], ['threads.com','threads'], ['l.threads.com','threads'],
    ['x.com','x'], ['t.co','x'], ['www.pinterest.com','pin'], ['pin.it','pin'],
    ['appagg.com','appagg'], ['www.appagg.com','appagg'], ['reddit.com','reddit'], ['www.reddit.com','reddit'], ['old.reddit.com','reddit']
  ]);
  const known = new Set(sources.values());
  const utm = page.searchParams.get('utm_source')?.toLowerCase();
  const from = document.referrer ? new URL(document.referrer).hostname : '';
  const hint = new URLSearchParams(page.hash.slice(1)).get('via');
  if (['gclid','wbraid','gbraid','msclkid'].some(k => page.searchParams.has(k)) ||
      /^(paid.*|cpc|ppc|display|cpm)$/i.test(page.searchParams.get('utm_medium') || '')) return;
  // Direct tagged links take precedence. A missing label remains unattributed.
  const label = utm && utm !== 'appagg.com' ? sources.get(utm) : sources.get(from) ||
    (from === page.hostname && known.has(hint) ? hint : '');
  if (!label) return;
  for (const link of document.querySelectorAll('a[data-guide]')) {
    const url = new URL(link.href);
    if (url.hostname !== 'apps.apple.com') continue;
    const ct = link.dataset.guide.replace(/^chat-/, label + '-');
    if (!/^[a-z0-9-]{1,30}$/.test(ct)) continue;
    url.searchParams.set('ct', ct);
    link.href = url.href;
  }
  // Carry only the short label from our index to our guides, never a referring URL.
  for (const link of document.querySelectorAll('a.item, a[data-read-guide]')) {
    const url = new URL(link.href);
    if (url.origin !== page.origin || !url.pathname.startsWith('/kdren-indie/apps/') || url.hash) continue;
    url.hash = 'via=' + label;
    link.href = url.href;
  }
})();
