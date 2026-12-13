<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Tab</title>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://w3.org viewBox=%220 0 100 100%22><circle cx=%2250%22 cy=%2250%22 r=%2245%22 fill=%22%234285F4%22/></svg>">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Roboto, Arial, sans-serif; }
    body { display: flex; flex-direction: column; height: 100vh; overflow: hidden; background: #fff; color: #202124; }

    /* Chrome-like Top Toolbar */
    .toolbar {
      display: flex; align-items: center; gap: 8px;
      height: 44px; padding: 0 12px;
      background: #f1f3f4; border-bottom: 1px solid #dadce0;
    }
    .nav-btn {
      background: none; border: none; border-radius: 50%;
      width: 30px; height: 30px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      color: #5f6368; font-size: 16px;
    }
    .nav-btn:hover { background: rgba(60, 64, 67, 0.08); }
    .omnibox {
      flex: 1; display: flex; align-items: center;
      background: #fff; border-radius: 18px;
      height: 30px; padding: 0 14px;
      border: 1px solid transparent;
    }
    .omnibox:focus-within { border-color: #4285F4; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .omnibox input {
      width: 100%; border: none; outline: none; font-size: 14px; background: transparent; color: inherit;
    }

    /* New Tab Home Screen */
    #homeScreen {
      flex: 1; display: flex; flex-direction: column;
      align-items: center; justify-content: center; padding-bottom: 80px;
    }
    .logo { font-size: 76px; font-weight: 500; letter-spacing: -2px; margin-bottom: 28px; user-select: none; }
    .g1 { color: #4285F4; } .o1 { color: #EA4335; } .o2 { color: #FBBC05; }
    .g2 { color: #4285F4; } .l { color: #34A853; } .e { color: #EA4335; }
    .home-search {
      width: 90%; max-width: 560px; height: 46px; padding: 0 20px;
      border-radius: 24px; border: 1px solid #dfe1e5;
      box-shadow: 0 1px 6px rgba(32,33,36,0.12); display: flex; align-items: center;
    }
    .home-search input { width: 100%; border: none; outline: none; font-size: 16px; background: transparent; color: inherit; }

    /* Proxy Viewport */
    #viewport { flex: 1; width: 100%; border: none; display: none; background: #fff; }

    /* Dark Mode Support */
    @media (prefers-color-scheme: dark) {
      body { background: #202124; color: #e8eaed; }
      .toolbar { background: #35363a; border-color: #202124; }
      .nav-btn { color: #bdc1c6; }
      .nav-btn:hover { background: rgba(255,255,255,0.1); }
      .omnibox { background: #202124; }
      .home-search { background: #303134; border-color: #5f6368; }
    }
  </style>
</head>
<body>

  <div class="toolbar">
    <button class="nav-btn" onclick="goBack()" title="Back">&#8592;</button>
    <button class="nav-btn" onclick="goForward()" title="Forward">&#8594;</button>
    <button class="nav-btn" onclick="reloadPage()" title="Reload">&#8635;</button>
    <button class="nav-btn" onclick="goHome()" title="Home">&#8962;</button>
    <form class="omnibox" onsubmit="handleSearch(event, 'topInput')">
      <input type="text" id="topInput" placeholder="Search DuckDuckGo or type a URL" autocomplete="off">
    </form>
  </div>

  <div id="homeScreen">
    <div class="logo">
      <span class="g1">G</span><span class="o1">o</span><span class="o2">o</span><span class="g2">g</span><span class="l">l</span><span class="e">e</span>
    </div>
    <form class="home-search" onsubmit="handleSearch(event, 'homeInput')">
      <input type="text" id="homeInput" placeholder="Search or enter web address" autocomplete="off">
    </form>
  </div>

  <iframe id="viewport" sandbox="allow-forms allow-scripts allow-same-origin allow-popups"></iframe>

  <script>
    const viewport = document.getElementById('viewport');
    const homeScreen = document.getElementById('homeScreen');
    const topInput = document.getElementById('topInput');
    const homeInput = document.getElementById('homeInput');

    function formatDestination(query) {
      query = query.trim();
      if (!query) return null;
      if (query.startsWith('http://') || query.startsWith('https://')) return query;
      if (query.includes('.') && !query.includes(' ')) return 'https://' + query;
      return 'https://duckduckgo.com' + encodeURIComponent(query);
    }

    function loadUrl(rawQuery) {
      const target = formatDestination(rawQuery);
      if (!target) return;

      topInput.value = target;
      homeScreen.style.display = 'none';
      viewport.style.display = 'block';
      viewport.src = '/api/proxy?url=' + encodeURIComponent(target);
    }

    function handleSearch(e, inputId) {
      e.preventDefault();
      loadUrl(document.getElementById(inputId).value);
    }

    function goHome() {
      viewport.style.display = 'none';
      viewport.src = 'about:blank';
      homeScreen.style.display = 'flex';
      topInput.value = '';
      homeInput.value = '';
    }

    function goBack() { try { viewport.contentWindow.history.back(); } catch(e) {} }
    function goForward() { try { viewport.contentWindow.history.forward(); } catch(e) {} }
    function reloadPage() { try { viewport.contentWindow.location.reload(); } catch(e) {} }
  </script>

</body>
</html>
