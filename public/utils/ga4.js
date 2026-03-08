window.addEventListener('load', () => {
  const KEY = 'consent';
  if (localStorage.getItem(KEY) !== 'granted') return;

  function sendPageView() {
    if (typeof window.gtag !== 'function') {
      return requestAnimationFrame(sendPageView);
    }
    
    window.gtag('event', 'page_view', {
      page_location: window.location.href,
      page_path: window.location.pathname,
      page_title: document.title,
    });
  }

  sendPageView();
});
