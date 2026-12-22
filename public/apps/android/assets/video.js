// Click-to-play promo videos on the app pages. Each card is a plain link to the video on
// YouTube (it still works without JavaScript); a tap swaps it for a privacy-enhanced
// youtube-nocookie.com frame, so nothing loads from YouTube until the visitor asks for it.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-video-id]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const frame = document.createElement('iframe');
  frame.className = 'video-frame';
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(link.dataset.videoId)}?autoplay=1&playsinline=1&rel=0`;
  frame.title = link.dataset.videoTitle || 'Video';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  link.replaceWith(frame);
  frame.focus();
});
