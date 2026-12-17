(() => {
  const to = new URL(document.querySelector('link[rel=canonical]').href);
  if (to.origin !== location.origin || !to.pathname.startsWith('/kdren-indie/')) return;
  to.search = location.search;
  to.hash = location.hash;
  if (!to.hash && document.referrer && !to.searchParams.has('utm_source')) {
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
    const label = sources.get(new URL(document.referrer).hostname);
    if (label) to.hash = 'via=' + label;
  }
  location.replace(to.href);
})();
