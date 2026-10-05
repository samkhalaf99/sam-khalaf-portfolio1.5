/* ==========================================================================
   Sam Khalaf — portfolio scripts

   The page reads correctly without this file. The script adds:

   1. Mobile navigation   4. Image viewer
   2. Scroll spy          5. Progress, videos, reveal
   3. Copy email          6. HMI demo

   No dependencies. The only network requests are the YouTube players for the
   project videos, created when a video scrolls into view.
   ========================================================================== */

(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     1. Mobile navigation
     ------------------------------------------------------------------------ */
  const nav = $('#site-nav');
  const navToggle = $('#nav-toggle');

  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  }
  const navIsOpen = () => navToggle?.getAttribute('aria-expanded') === 'true';

  navToggle?.addEventListener('click', () => setNav(!navIsOpen()));
  nav?.addEventListener('click', event => {
    if (event.target.closest('a')) setNav(false);
  });
  document.addEventListener('click', event => {
    if (navIsOpen() && !nav.contains(event.target) && !navToggle.contains(event.target)) setNav(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navIsOpen()) {
      setNav(false);
      navToggle.focus();
    }
  });
  window.matchMedia('(min-width: 54rem)').addEventListener?.('change', event => {
    if (event.matches) setNav(false);
  });

  /* ------------------------------------------------------------------------
     2. Scroll spy: mark the nav link for the section crossing mid-screen
     ------------------------------------------------------------------------ */
  const navLinks = $$('#site-nav a[href^="#"]');
  const spiedSections = navLinks.map(link => $(link.hash)).filter(Boolean);

  if ('IntersectionObserver' in window && spiedSections.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const link = navLinks.find(item => item.hash === `#${entry.target.id}`);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach(item => item.removeAttribute('aria-current'));
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    spiedSections.forEach(section => spy.observe(section));
  }

  /* ------------------------------------------------------------------------
     3. Copy email
     ------------------------------------------------------------------------ */
  $$('[data-copy]').forEach(button => {
    const idleLabel = button.textContent;
    let timer;
    button.addEventListener('click', async () => {
      window.clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = 'Copied';
      } catch (_) {
        // Clipboard blocked (older browser or file:// preview): select the address instead.
        const target = $(button.dataset.copyTarget || '');
        if (target) {
          const range = document.createRange();
          range.selectNodeContents(target);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
        }
        button.textContent = 'Selected, press Ctrl+C';
      }
      timer = window.setTimeout(() => { button.textContent = idleLabel; }, 2600);
    });
  });

  /* ------------------------------------------------------------------------
     4. Image viewer
     Links marked data-zoom open in a native <dialog>. Links that share the
     same data-zoom value form a gallery. Without JavaScript (or with a
     modifier key held) the link simply opens the full-size image.
     ------------------------------------------------------------------------ */
  const viewer = $('#viewer');

  if (viewer && typeof viewer.showModal === 'function') {
    const image = new Image();
    image.className = 'viewer-image';
    $('.viewer-stage', viewer).append(image);
    const caption = $('.viewer-caption', viewer);
    const count = $('.viewer-count', viewer);
    const previous = $('[data-viewer-prev]', viewer);
    const next = $('[data-viewer-next]', viewer);
    let gallery = [];
    let index = 0;
    let opener = null;

    function show(position) {
      index = (position + gallery.length) % gallery.length;
      const link = gallery[index];
      const thumbnail = $('img', link);
      viewer.classList.add('is-loading');
      image.alt = thumbnail?.alt || link.dataset.caption || link.textContent.trim();
      image.src = link.href;
      caption.textContent = link.dataset.caption || thumbnail?.alt || '';
      count.textContent = gallery.length > 1 ? `${index + 1} of ${gallery.length}` : '';
      previous.hidden = next.hidden = gallery.length < 2;
    }

    image.addEventListener('load', () => viewer.classList.remove('is-loading'));
    image.addEventListener('error', () => viewer.classList.remove('is-loading'));

    document.addEventListener('click', event => {
      const link = event.target.closest('a[data-zoom]');
      if (!link) return;
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      opener = link;
      // A gallery is every link that shares this link's data-zoom value, one entry per image:
      // the lead picture and its "View all" button point at the same file and count once.
      const seen = new Set();
      gallery = link.dataset.zoom
        ? $$(`a[data-zoom="${link.dataset.zoom}"]`).filter(item => !seen.has(item.href) && seen.add(item.href))
        : [link];
      show(Math.max(0, gallery.findIndex(item => item.href === link.href)));
      viewer.showModal();
    });

    previous.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    $('[data-viewer-close]', viewer).addEventListener('click', () => viewer.close());

    viewer.addEventListener('keydown', event => {
      if (gallery.length < 2) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
    });
    // A click on the backdrop (the dialog element itself) closes the viewer.
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => {
      image.removeAttribute('src');
      opener?.focus({ preventScroll: true });
    });
  }

  // Links to an issuer's records (the logos in the introduction) open the archive
  // that holds them, then scroll there.
  function revealTarget(hash) {
    if (!/^#certs-/.test(hash)) return false;
    const target = document.getElementById(hash.slice(1));
    if (!target) return false;
    for (let box = target.closest('details'); box; box = box.parentElement.closest('details')) box.open = true;
    window.requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
    return true;
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#certs-"]');
    if (link && revealTarget(link.hash)) {
      event.preventDefault();
      window.history.replaceState(null, '', link.hash);
    }
  });
  revealTarget(window.location.hash);

  /* ------------------------------------------------------------------------
     5. Progress and reveal
     A hairline along the top edge shows how far down the page the reader is.
     Cards light up under the pointer, the opening has a slow field of nodes
     behind it, and panels fade up once as they scroll into view. The class
     that hides them is only added here, so nothing is hidden without JavaScript.
     ------------------------------------------------------------------------ */
  let progressQueued = false;
  const updateProgress = () => {
    progressQueued = false;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    root.style.setProperty('--read', scrollable > 0 ? (window.scrollY / scrollable).toFixed(4) : '0');
    root.classList.toggle('is-scrolled', window.scrollY > 900);   // shows the back-to-top button
  };
  const requestProgress = () => {
    if (progressQueued) return;
    progressQueued = true;
    window.requestAnimationFrame(updateProgress);
  };
  window.addEventListener('scroll', requestProgress, { passive: true });
  window.addEventListener('resize', requestProgress);
  updateProgress();

  // "+N more" tiles: show the rest of an issuer's certificates and move focus to the first new one.
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-more]');
    if (!button) return;
    const group = document.getElementById(button.dataset.more);
    if (!group) return;
    group.classList.add('is-open');
    $('.cert-extra a', group)?.focus();
  });

  // Project videos. A YouTube player is created the first time its frame is half in view
  // and starts muted (browsers only allow muted autoplay). After that it is paused when
  // it leaves the screen and resumed when it returns. With reduced motion or data saver
  // on, nothing starts by itself: the frame stays a "Play video" button.
  // Preview pictures for the project videos: YouTube's largest still for each one
  // (1280 x 720), falling back to smaller sizes when a video has no large still.
  // If none loads (for example offline), the frame keeps its plain Play button.
  $$('.video-frame').forEach(frame => {
    const sizes = ['maxresdefault', 'hq720', 'sddefault', 'hqdefault'];
    const poster = new Image();
    let attempt = 0;
    const tryNext = () => {
      if (attempt === sizes.length) {
        poster.remove();
        return;
      }
      poster.src = `https://i.ytimg.com/vi/${frame.dataset.video}/${sizes[attempt]}.jpg`;
      attempt += 1;
    };
    poster.className = 'video-poster';
    poster.alt = '';
    poster.width = 1280;
    poster.height = 720;
    poster.decoding = 'async';
    poster.loading = 'lazy';            // fetched only when the video is near the screen
    poster.addEventListener('error', tryNext);
    poster.addEventListener('load', () => {
      // a missing still comes back as a 120-pixel grey placeholder, not as an error
      if (poster.naturalWidth < 400) tryNext();
      else frame.classList.add('has-poster');
    });
    frame.prepend(poster);
    tryNext();
  });

  // YouTube only plays inside a page served over http(s); opened straight from a folder,
  // the frames stay links that open the video on YouTube.
  const videoFrames = /^https?:$/.test(window.location.protocol) ? $$('.video-frame') : [];
  if (videoFrames.length) {
    const quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection && navigator.connection.saveData);
    const origin = `&origin=${encodeURIComponent(window.location.origin)}`;
    const buildPlayer = (frame, muted) => {
      if (frame.dataset.ready) return;
      const id = frame.dataset.video;
      const player = document.createElement('iframe');
      player.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');   // YouTube requires a referrer
      // loop needs the playlist parameter; vq asks for 1080p, which YouTube honours when the connection allows
      player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=${muted ? 1 : 0}&playsinline=1&loop=1&playlist=${id}` +
        `&rel=0&iv_load_policy=3&enablejsapi=1&vq=hd1080${origin}`;
      player.title = frame.dataset.title;
      player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.dataset.ready = 'true';
      frame.replaceChildren(player);
    };
    const tellPlayer = (frame, command) => {
      const player = $('iframe', frame);
      if (player && player.contentWindow) {
        player.contentWindow.postMessage(JSON.stringify({ event: 'command', func: command, args: [] }), 'https://www.youtube-nocookie.com');
      }
    };
    videoFrames.forEach(frame => {
      $('.video-link', frame).addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;   // let "open in a new tab" through
        event.preventDefault();
        buildPlayer(frame, false);
      });
    });
    if (!quiet && 'IntersectionObserver' in window) {
      const watcher = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const half = entry.intersectionRatio >= 0.5;
          if (!entry.target.dataset.ready) {
            if (half) buildPlayer(entry.target, true);
          } else {
            tellPlayer(entry.target, half ? 'playVideo' : 'pauseVideo');
          }
        });
      }, { threshold: [0, 0.5] });
      videoFrames.forEach(frame => watcher.observe(frame));
    }
  }

  // Cards marked .glow light up under the pointer.
  document.addEventListener('pointermove', event => {
    const card = event.target.closest?.('.glow');
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - box.left}px`);
    card.style.setProperty('--my', `${event.clientY - box.top}px`);
  }, { passive: true });

  // The opening's background: a slow field of connected nodes. Decoration only;
  // it stops when scrolled out of view and stays still for reduced motion.
  const net = $('.hero-net');
  if (net && net.getContext) {
    const pen = net.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const REACH = 150;
    let width = 0;
    let height = 0;
    let nodes = [];
    let frame = 0;
    let onScreen = true;

    const draw = () => {
      pen.clearRect(0, 0, width, height);
      nodes.forEach(node => {
        if (!still) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
        }
      });
      for (let a = 0; a < nodes.length; a += 1) {
        for (let b = a + 1; b < nodes.length; b += 1) {
          const gap = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
          if (gap > REACH) continue;
          pen.strokeStyle = `rgba(110, 190, 255, ${(0.34 * (1 - gap / REACH)).toFixed(3)})`;
          pen.beginPath();
          pen.moveTo(nodes[a].x, nodes[a].y);
          pen.lineTo(nodes[b].x, nodes[b].y);
          pen.stroke();
        }
      }
      pen.fillStyle = 'rgba(130, 225, 255, 0.85)';
      nodes.forEach(node => {
        pen.beginPath();
        pen.arc(node.x, node.y, 1.6, 0, Math.PI * 2);
        pen.fill();
      });
    };
    const loop = () => {
      draw();
      if (onScreen && !still) frame = window.requestAnimationFrame(loop);
    };
    const layout = () => {
      const box = net.getBoundingClientRect();
      const density = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      net.width = Math.round(width * density);
      net.height = Math.round(height * density);
      pen.setTransform(density, 0, 0, density, 0, 0);
      pen.lineWidth = 1;
      const count = Math.round(Math.min(70, Math.max(22, (width * height) / 17000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24
      }));
      draw();
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        window.cancelAnimationFrame(frame);
        if (onScreen && !still) frame = window.requestAnimationFrame(loop);
      }).observe(net);
    }
    window.addEventListener('resize', layout);
    layout();
    if (!still) frame = window.requestAnimationFrame(loop);
  }

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const blocks = $$('.sec-head, .flagship, .minor, .role, .layer, .cred, .quote, .contact, .highlight');
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        reveal.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    blocks.forEach(block => {
      block.classList.add('reveal');
      reveal.observe(block);
    });
  }

  /* ------------------------------------------------------------------------
     6. HMI demo
     A small plant model with three displays (cooling, power, network) and
     three fault scenarios. All values are synthetic and live only in this
     page: there are no network calls and nothing is connected to equipment.

     Conventions borrowed from high-performance HMI practice:
       - normal operation is drawn in grays; color appears only for alarms
       - every alarm is coded three ways: color, shape, and priority number
       - analog values sit on a bar that shows their normal range
       - unacknowledged alarms flash until the operator acknowledges them
       - a value that stops updating is marked stale instead of looking live
       - pipes and wires are dark only while they carry flow or power

     On wide screens each display is a process diagram (a chilled water loop,
     an electrical one-line, a network drawing). On phones the same states are
     shown as equipment tiles, which also serve screen readers.
     ------------------------------------------------------------------------ */
  const hmi = $('#hmi');

  if (hmi) {
    const ui = {
      tabs: $$('[role="tab"]', hmi),
      panel: $('#hmi-panel', hmi),
      counts: $('#hmi-counts', hmi),
      alarmRows: $('#hmi-alarm-rows', hmi),
      ack: $('#hmi-ack', hmi),
      mimic: $('#hmi-mimic', hmi),
      mimicTitle: $('#hmi-mimic-title', hmi),
      equipment: $('#hmi-equipment', hmi),
      values: $('#hmi-values', hmi),
      trendTitle: $('#hmi-trend-title', hmi),
      trend: $('#hmi-trend', hmi),
      scenarioButtons: $$('[data-scenario]', hmi),
      timeline: $('#hmi-timeline', hmi),
      outcome: $('#hmi-outcome', hmi),
      outcomeEvent: $('#hmi-outcome-event', hmi),
      outcomeResponse: $('#hmi-outcome-response', hmi),
      outcomeResult: $('#hmi-outcome-result', hmi),
      expand: $('#demo-expand', hmi),
      tagRows: $('#hmi-tag-rows', hmi)
    };

    const TICK_MS = 500;                 // model update period
    const TREND_POINTS = 60;             // 60 samples x 0.5 s = last 30 s
    const CHWS_HIGH = 46.0;              // high alarm limit, degrees F
    const CHWS_HIGH_CLEAR = 45.5;        // 0.5 degree deadband so the alarm cannot chatter
    const IDLE_TEXT = 'No scenario active. Plant operating normally.';

    // Discrete states plus analog values. Analog values chase a target with a
    // first-order lag, which is how a real process variable settles.
    const nominal = () => ({
      ch1: 'Running', ch2: 'Standby', p1: 'Running', p2: 'Standby',
      util: 'Available', gen: 'Standby', ats: 'On utility', ups: 'Online',
      plc: 'Connected', pm: 'Connected', bms: 'Connected', sw: 'Up',
      online: 12, stale: false,
      chws: 44.0, chwr: 54.0, it: 6.40, fac: 8.32, batt: 100, age: 1.2, good: 100
    });
    const ANALOG = { chws: 0.14, chwr: 0.14, fac: 0.35, batt: 0.2, age: 0.12, good: 0.5 }; // lag per tick

    let state = nominal();
    let target = nominal();
    let alarms = [];
    let trends = {};
    let view = 'cooling';
    let scenario = 'normal';
    let timers = [];
    let pendingSteps = 0;
    let ticker = null;
    const lastHtml = new Map();          // skip DOM writes when nothing changed

    /* ---- Display definitions --------------------------------------------- */

    const DISPLAYS = {
      cooling: {
        title: 'Chilled water loop',
        mimic: coolingMimic,
        equipment: s => [
          { tag: 'CH-01', name: 'Chiller 1', state: s.ch1, note: 'Lead' },
          { tag: 'CH-02', name: 'Chiller 2', state: s.ch2, note: 'Lag' },
          { tag: 'CHWP-1', name: 'CHW pump 1', state: s.p1 },
          { tag: 'CHWP-2', name: 'CHW pump 2', state: s.p2 }
        ],
        values: s => [
          { name: 'CHW supply temp', tag: 'TT-101', value: s.chws, unit: '°F', dp: 1, min: 38, max: 52, lo: 42, hi: 46 },
          { name: 'CHW return temp', tag: 'TT-102', value: s.chwr, unit: '°F', dp: 1, min: 48, max: 62, lo: 52, hi: 56 },
          { name: 'Plant ΔT', tag: 'DT-100', value: s.chwr - s.chws, unit: '°F', dp: 1, min: 4, max: 16, lo: 8, hi: 12 }
        ],
        trend: { key: 'chws', title: 'CHW supply temp', unit: '°F', dp: 1, min: 40, max: 50, lo: 42, hi: 46, limit: CHWS_HIGH },
        stale: s => s.stale,
        tags: s => [
          ['[demo]CHW/CH01/State', s.ch1],
          ['[demo]CHW/CH02/State', s.ch2],
          ['[demo]CHW/SupplyTemp', `${s.chws.toFixed(1)} °F`],
          ['[demo]CHW/ReturnTemp', `${s.chwr.toFixed(1)} °F`],
          ['[demo]CHW/DeltaT', `${(s.chwr - s.chws).toFixed(1)} °F`]
        ]
      },
      power: {
        title: 'Electrical one-line',
        mimic: powerMimic,
        equipment: s => [
          { tag: 'UTIL-A', name: 'Utility feed A', state: s.util },
          { tag: 'GEN-1', name: 'Generator 1', state: s.gen },
          { tag: 'ATS-1', name: 'Transfer switch', state: s.ats },
          { tag: 'UPS-A', name: 'UPS A', state: s.ups }
        ],
        values: s => [
          { name: 'IT load', tag: 'PM-IT', value: s.it, unit: 'MW', dp: 2, min: 0, max: 8, lo: 4, hi: 7.2 },
          { name: 'PUE', tag: 'PUE', value: s.fac / s.it, unit: '', dp: 2, min: 1, max: 2, lo: 1, hi: 1.5 },
          { name: 'UPS A battery', tag: 'UPS-A', value: s.batt, unit: '%', dp: 0, min: 0, max: 100, lo: 90, hi: 100 }
        ],
        trend: { key: 'fac', title: 'Facility load', unit: 'MW', dp: 2, min: 6, max: 9, lo: 7.8, hi: 8.8 },
        stale: () => false,
        tags: s => [
          ['[demo]EPMS/UtilityA/Status', s.util],
          ['[demo]EPMS/ATS1/Position', s.ats],
          ['[demo]EPMS/UPSA/Mode', s.ups],
          ['[demo]EPMS/ITLoad', `${s.it.toFixed(2)} MW`],
          ['[demo]EPMS/FacilityLoad', `${s.fac.toFixed(2)} MW`]
        ]
      },
      network: {
        title: 'Control network',
        mimic: networkMimic,
        equipment: s => [
          { tag: 'PLC-CH', name: 'Chiller plant PLC', state: s.plc },
          { tag: 'PM-GW', name: 'Power meters, Modbus TCP', state: s.pm },
          { tag: 'BMS-GW', name: 'BMS gateway, BACnet/IP', state: s.bms },
          { tag: 'SW-OT', name: 'OT switch', state: s.sw }
        ],
        values: s => [
          { name: 'Devices online', tag: 'NET', value: s.online, unit: 'of 12', dp: 0, min: 0, max: 12, lo: 11.5, hi: 12 },
          { name: 'Oldest tag update', tag: 'NET', value: s.age, unit: 's', dp: 1, min: 0, max: 60, lo: 0, hi: 5 },
          { name: 'Tags with good quality', tag: 'NET', value: s.good, unit: '%', dp: 0, min: 0, max: 100, lo: 95, hi: 100 }
        ],
        trend: { key: 'age', title: 'Oldest tag update', unit: 's', dp: 1, min: 0, max: 60, lo: 0, hi: 5 },
        stale: () => false,
        tags: s => [
          ['[demo]Gateway/PLC-CH/Connected', String(s.plc === 'Connected')],
          ['[demo]Gateway/PM-GW/Connected', 'true'],
          ['[demo]Gateway/BMS-GW/Connected', 'true'],
          ['[demo]Gateway/DevicesOnline', `${s.online} of 12`],
          ['[demo]Gateway/OldestUpdate', `${s.age.toFixed(1)} s`]
        ]
      }
    };

    // States drawn as energized (bright). "Starting" is drawn as a transition; everything else is dark.
    const ENERGIZED = new Set(['Running', 'Online', 'Connected', 'Available', 'Up', 'On utility', 'On generator', 'On battery']);
    const modeOf = status => (status === 'Starting' ? 'moving' : ENERGIZED.has(status) ? 'on' : 'off');

    /* ---- Process diagrams (SVG, 760 x 350 units) ---------------------------
       Each function draws one display from the model. Geometry is written out
       plainly so a position can be found and nudged by hand.                    */

    const trim = number => Number(number.toFixed(2));
    const symbol = (alarm, x, y) =>
      (alarm ? `<use href="#pri-${alarm.priority}" x="${x}" y="${y}" width="22" height="22"></use>` : '');
    const line = (kind, d, on, extra = '') => `<path class="${kind}" data-on="${on}"${extra} d="${d}"></path>`;

    function coolingMimic(s) {
      const flowA = s.p1 === 'Running';          // CH-01 branch carries flow while its pump runs
      const flowB = s.p2 === 'Running';
      const flow = flowA || flowB;

      const chiller = (y, tag, status, duty) =>
        `<g class="eq" data-mode="${modeOf(status)}"><rect x="110" y="${y}" width="124" height="60"></rect>` +
        `<text class="m-tag" x="121" y="${y + 24}">${tag}</text>` +
        `<text class="m-sub" x="224" y="${y + 24}" text-anchor="end">${duty}</text>` +
        `<text class="m-state" x="121" y="${y + 47}">${status}</text></g>` +
        symbol(alarmFor(tag), 223, y - 12);

      // Isolation valve, then pump, on each chiller's discharge.
      const train = (y, tag, status, open) =>
        `<path class="valve" data-open="${open}" d="M262 ${y - 9} 286 ${y + 9}V${y - 9}L262 ${y + 9}Z"></path>` +
        `<g class="eq" data-mode="${modeOf(status)}"><circle cx="340" cy="${y}" r="20"></circle>` +
        `<path class="glyph" d="M332 ${y - 11} 352 ${y} 332 ${y + 11}Z"></path></g>` +
        `<text class="m-tag" x="340" y="${y - 29}" text-anchor="middle">${tag}</text>` +
        `<text class="m-sub" x="340" y="${y + 39}" text-anchor="middle">${status}</text>`;

      // Temperature transmitter: instrument bubble, leader to the pipe, live reading.
      const reading = (cx, cy, leader, loop, label, value) =>
        `<path class="leader" d="${leader}"></path>` +
        `<g class="bubble"><circle cx="${cx}" cy="${cy}" r="20"></circle>` +
        `<text x="${cx}" y="${cy - 3}">TT</text><text x="${cx}" y="${cy + 11}">${loop}</text></g>` +
        (s.stale ? '' : symbol(alarmFor(`TT-${loop}`), cx - 36, cy - 34)) +
        `<text class="m-sub" x="${cx + 28}" y="${cy - 7}">${label}</text>` +
        `<text class="m-val${s.stale ? ' is-stale' : ''}" x="${cx + 28}" y="${cy + 13}">${value.toFixed(1)}<tspan class="m-unit" dx="4">°F</tspan></text>` +
        (s.stale ? `<g class="m-stale"><rect x="${cx + 28}" y="${cy + 19}" width="44" height="18"></rect><text x="${cx + 50}" y="${cy + 32.5}">stale</text></g>` : '');

      return `<svg viewBox="0 0 760 350" focusable="false">` +
        // return header, back from the load to both chillers
        line('pipe', 'M642 130V48H70V130', flow) + line('pipe', 'M70 130H110', flowA) + line('pipe', 'M70 130V250H110', flowB) +
        // supply, from each chiller through its pump to the common header and the load
        line('pipe', 'M234 130H400V190', flowA) + line('pipe', 'M234 250H400V190', flowB) + line('pipe', 'M400 190H560', flow) +
        line('arrow', 'M306 41l-13 7 13 7Z', flow) + line('arrow', 'M63 84l7 13 7-13Z', flow) + line('arrow', 'M522 183l13 7-13 7Z', flow) +
        chiller(100, 'CH-01', s.ch1, 'Lead') + chiller(220, 'CH-02', s.ch2, 'Lag') +
        train(130, 'CHWP-1', s.p1, flowA || s.p1 === 'Starting') + train(250, 'CHWP-2', s.p2, flowB || s.p2 === 'Starting') +
        reading(452, 234, 'M452 190V214', '101', 'CHW supply', s.chws) +
        reading(468, 92, 'M468 48V72', '102', 'CHW return', s.chwr) +
        `<g class="eq" data-mode="on"><rect x="560" y="130" width="164" height="100"></rect>` +
        `<text class="m-tag" x="572" y="154">DH-01</text><text class="m-sub" x="572" y="173">Data hall</text>` +
        `<text class="m-val" x="572" y="203">${s.it.toFixed(2)}<tspan class="m-unit" dx="4">MW</tspan></text>` +
        `<text class="m-sub" x="572" y="220">IT load</text></g>` +
        (s.stale ? `<text class="m-stale-note" x="70" y="332">Last-known values. PLC-CH is not responding.</text>` : '') +
        `</svg>`;
    }

    function powerMimic(s) {
      const utilityLive = s.util === 'Available';
      const generatorLive = s.gen === 'Running';
      const onGenerator = s.ats === 'On generator';
      const busLive = onGenerator ? generatorLive : utilityLive;
      const onBattery = s.ups === 'On battery';
      const mechanical = busLive ? Math.max(0, s.fac - s.it * 1.05) : 0;   // facility load less IT load and UPS losses
      const loadArrow = (x, live) => line('arrow', `M${x - 7} 320l7 13 7-13Z`, live);

      return `<svg viewBox="0 0 760 350" focusable="false">` +
        // sources and their feeders into the transfer switch
        line('wire', 'M200 70V132H330V156', utilityLive) + line('wire', 'M520 70V132H390V156', generatorLive) +
        `<g class="eq" data-mode="${utilityLive ? 'on' : 'off'}"><circle cx="200" cy="50" r="20"></circle>` +
        `<path class="glyph" d="M188 50q6-13 12 0t12 0"></path></g>` +
        `<text class="m-tag" x="168" y="46" text-anchor="end">UTIL-A</text>` +
        `<text class="m-state" x="168" y="66" text-anchor="end">${s.util}</text>` + symbol(alarmFor('UTIL-A'), 213, 20) +
        `<g class="eq" data-mode="${modeOf(s.gen)}"><circle cx="520" cy="50" r="20"></circle>` +
        `<text class="m-glyph" x="520" y="56" text-anchor="middle">G</text></g>` +
        `<text class="m-tag" x="552" y="46">GEN-1</text><text class="m-state" x="552" y="66">${s.gen}</text>` +
        `<rect class="breaker" data-closed="true" x="193" y="94" width="14" height="14"></rect><text class="m-sub" x="216" y="106">52-U</text>` +
        `<rect class="breaker" data-closed="${generatorLive}" x="513" y="94" width="14" height="14"></rect><text class="m-sub" x="536" y="106">52-G</text>` +
        // automatic transfer switch: the arm rests on N (normal) or E (emergency)
        `<g class="eq" data-mode="on"><rect x="300" y="146" width="120" height="62"></rect>` +
        `<circle class="node" cx="330" cy="160" r="4"></circle><circle class="node" cx="390" cy="160" r="4"></circle><circle class="node" cx="360" cy="196" r="4"></circle>` +
        `<path class="arm" d="M360 196L${onGenerator ? 388 : 332} 163"></path>` +
        `<text class="m-sub" x="313" y="187">N</text><text class="m-sub" x="398" y="187">E</text></g>` +
        `<text class="m-tag" x="432" y="172">ATS-1</text><text class="m-state" x="432" y="192">${s.ats}</text>` +
        // main bus and the two loads it feeds
        line('wire', 'M360 200V228', busLive) + line('wire bus', 'M150 228H610', busLive) +
        `<text class="m-sub" x="150" y="215">Main bus</text>` +
        line('wire', 'M250 228V256', busLive) + line('wire', 'M500 228V256', busLive) +
        `<g class="eq" data-mode="on"><rect x="190" y="256" width="120" height="50"></rect>` +
        `<text class="m-tag" x="201" y="277">UPS-A</text><text class="m-state" x="201" y="297">${s.ups}</text></g>` + symbol(alarmFor('UPS-A'), 299, 245) +
        `<g class="eq" data-mode="${busLive ? 'on' : 'off'}"><rect x="440" y="256" width="120" height="50"></rect>` +
        `<text class="m-tag" x="451" y="277">MCC-1</text><text class="m-state" x="451" y="297">${busLive ? 'Powered' : 'No power'}</text></g>` +
        // battery string, dark only while it is carrying the load
        `<rect class="batt" x="112" y="272" width="38" height="18"></rect><rect class="batt-nub" x="150" y="277" width="4" height="8"></rect>` +
        `<rect class="batt-level" x="114" y="274" width="${trim(34 * s.batt / 100)}" height="14"></rect>` +
        line('wire', 'M154 281H190', onBattery) +
        `<text class="m-sub" x="131" y="264" text-anchor="middle">Battery</text>` +
        `<text class="m-sub" x="131" y="308" text-anchor="middle">${s.batt.toFixed(0)} %</text>` +
        // outgoing loads
        line('wire', 'M250 306V322', true) + loadArrow(250, true) +
        `<text class="m-val" x="268" y="332">${s.it.toFixed(2)}<tspan class="m-unit" dx="4">MW IT load</tspan></text>` +
        line('wire', 'M500 306V322', busLive) + loadArrow(500, busLive) +
        `<text class="m-val" x="518" y="332">${mechanical.toFixed(2)}<tspan class="m-unit" dx="4">MW chillers, pumps</tspan></text>` +
        `</svg>`;
    }

    function networkMimic(s) {
      const up = status => status === 'Connected' || status === 'Up';
      const link = (d, ok) => line('wire', d, ok, ok ? '' : ' data-down');
      const device = (x, tag, status, role) =>
        `<g class="eq" data-mode="${up(status) ? 'on' : 'off'}"><rect x="${x}" y="232" width="160" height="58"></rect>` +
        `<text class="m-tag" x="${x + 11}" y="255">${tag}</text><text class="m-state" x="${x + 11}" y="277">${status}</text></g>` +
        `<text class="m-sub" x="${x + 80}" y="312" text-anchor="middle">${role}</text>` + symbol(alarmFor(tag), x + 149, 221);
      const ports = Array.from({ length: 8 }, (_, i) =>
        `<rect class="port" x="${352 + i * 16}" y="135" width="10" height="10"></rect>`).join('');

      return `<svg viewBox="0 0 760 350" focusable="false">` +
        link('M380 76V118', true) + link('M320 162V198H140V232', up(s.plc)) + link('M380 162V232', up(s.pm)) + link('M440 162V198H620V232', up(s.bms)) +
        (up(s.plc) ? '' : `<path class="cross" d="M132 207l16 16m0-16l-16 16"></path>`) +
        `<g class="eq" data-mode="on"><rect x="290" y="20" width="180" height="56"></rect>` +
        `<text class="m-tag" x="301" y="43">SCADA-GW</text><text class="m-sub" x="301" y="63">SCADA gateway</text></g>` +
        `<text class="m-sub" x="270" y="43" text-anchor="end">Devices online</text>` +
        `<text class="m-val" x="270" y="65" text-anchor="end">${s.online}<tspan class="m-unit" dx="4">of 12</tspan></text>` +
        `<text class="m-sub" x="490" y="43">Oldest tag update</text>` +
        `<text class="m-val" x="490" y="65">${s.age.toFixed(1)}<tspan class="m-unit" dx="4">s</tspan></text>` +
        `<g class="eq" data-mode="on"><rect x="270" y="118" width="220" height="44"></rect><text class="m-tag" x="281" y="145">SW-OT</text>${ports}</g>` +
        `<text class="m-sub" x="502" y="145">OT switch</text>` +
        device(60, 'PLC-CH', s.plc, 'Chiller plant PLC') + device(300, 'PM-GW', s.pm, 'Power meters, Modbus TCP') + device(540, 'BMS-GW', s.bms, 'BMS, BACnet/IP') +
        `</svg>`;
    }

    /* ---- Scenarios: [delay in ms, step]. A step edits the model and returns the status line. ---- */

    const SCENARIOS = {
      chiller: [
        [0, s => {
          s.ch1 = 'Tripped'; s.p2 = 'Starting';
          target.chws = 47.2; target.chwr = 57.2; target.fac = 7.86;
          raise('CH01-TRIP', 2, 'CH-01', 'Chiller 1 tripped');
          return 'CH-01 tripped. Lag pump CHWP-2 commanded to start.';
        }],
        [2500, s => {
          s.p2 = 'Running'; s.ch2 = 'Starting';
          return 'CHWP-2 running, flow proven. Lag chiller CH-02 starting.';
        }],
        [6000, s => {
          s.ch2 = 'Running'; s.p1 = 'Standby';
          target.chws = 44.0; target.chwr = 54.0; target.fac = 8.32;
          return 'CH-02 running and carrying the load. Supply temperature recovering.';
        }],
        [12500, () => 'Plant stable on CH-02. CH-01 stays locked out until it is reset.']
      ],
      utility: [
        [0, s => {
          s.util = 'Lost'; s.ups = 'On battery'; s.gen = 'Starting'; s.ch1 = 'Stopped'; s.p1 = 'Stopped';
          target.batt = 97; target.fac = 6.72; target.chws = 45.4; target.chwr = 55.4;
          raise('UTIL-LOSS', 1, 'UTIL-A', 'Utility feed A lost');
          raise('UPS-BATT', 2, 'UPS-A', 'UPS A on battery');
          return 'Utility A lost. UPS A is carrying the IT load. Generator start signal sent.';
        }],
        [3500, s => {
          s.gen = 'Running';
          return 'GEN-1 at rated voltage and frequency. ATS-1 transferring.';
        }],
        [5000, s => {
          s.ats = 'On generator'; s.ups = 'Online'; s.p1 = 'Starting';
          target.batt = 100;
          clear('UPS-BATT');
          return 'ATS-1 on generator. UPS A back on input power. Mechanical loads restarting.';
        }],
        [7000, s => {
          s.p1 = 'Running'; s.ch1 = 'Starting';
          target.fac = 7.4;
          return 'CHWP-1 running. CH-01 restarting.';
        }],
        [10000, s => {
          s.ch1 = 'Running';
          target.fac = 8.32; target.chws = 44.0; target.chwr = 54.0;
          return 'Plant stable on generator. Utility A is still unavailable.';
        }]
      ],
      comms: [
        [0, s => {
          s.plc = 'No response'; s.online = 11; s.stale = true;
          target.age = 60; target.good = 58;
          raise('PLC-COMM', 2, 'PLC-CH', 'No response from chiller plant PLC');
          return 'PLC-CH stopped responding. Cooling values are last-known and marked stale.';
        }],
        [4500, () => 'Driver is retrying. The PLC still controls the plant locally; only visibility is lost.']
      ]
    };

    /* ---- The story beside the display: a timeline, then the outcome --------- */

    const OUTCOMES = {
      chiller: {
        event: 'Chiller 1 tripped.',
        response: 'The lag pump started and proved flow, then the lag chiller started. Supply temperature overshot its high limit and raised a priority 3 alarm, which cleared as CH-02 took the load.',
        result: 'Plant stable on CH-02. CH-01 is locked out, and its trip alarm stays active until someone resets it.'
      },
      utility: {
        event: 'Utility feed A was lost.',
        response: 'UPS A carried the IT load on battery while GEN-1 started. ATS-1 transferred to the generator and the mechanical loads restarted.',
        result: 'Plant stable on generator. The utility alarm stays active; the UPS alarm cleared once it was back on input power.'
      },
      comms: {
        event: 'The chiller plant PLC stopped answering the gateway.',
        response: 'Cooling tags went to Bad_Stale quality and are shown as last-known values while the driver retries.',
        result: 'The operator has lost sight of the chiller plant, not control of it: the PLC keeps running the plant locally.'
      }
    };

    let storyStart = 0;
    let entries = [];

    function resetStory() {
      entries = [];
      ui.timeline.innerHTML = `<li class="timeline-idle">${IDLE_TEXT}</li>`;
      ui.outcome.hidden = true;
    }

    function log(text) {
      entries.push({ at: (performance.now() - storyStart) / 1000, text });
      ui.timeline.innerHTML = entries.map(entry =>
        `<li><span class="timeline-t">T+${entry.at.toFixed(1)} s</span><span>${entry.text}</span></li>`).join('');
    }

    function showOutcome(name) {
      const outcome = OUTCOMES[name];
      if (!outcome) return;
      ui.outcomeEvent.textContent = outcome.event;
      ui.outcomeResponse.textContent = outcome.response;
      ui.outcomeResult.textContent = outcome.result;
      ui.outcome.hidden = false;
    }

    /* ---- Alarm handling --------------------------------------------------- */

    function raise(id, priority, tag, text) {
      const existing = alarms.find(alarm => alarm.id === id);
      if (existing) {
        if (!existing.active) Object.assign(existing, { active: true, acked: false, time: new Date() });
        return;
      }
      alarms.push({ id, priority, tag, text, time: new Date(), active: true, acked: false });
    }

    function clear(id) {
      const alarm = alarms.find(item => item.id === id);
      if (!alarm || !alarm.active) return;
      alarm.active = false;
      // A cleared alarm stays listed until someone has acknowledged it.
      if (alarm.acked) alarms = alarms.filter(item => item !== alarm);
    }

    function acknowledge() {
      const waiting = alarms.filter(alarm => !alarm.acked).length;
      if (!waiting) return;
      alarms.forEach(alarm => { alarm.acked = true; });
      alarms = alarms.filter(alarm => alarm.active);
      render();
      if (entries.length) log(`Operator acknowledged ${waiting} ${waiting === 1 ? 'alarm' : 'alarms'}.`);
    }

    const alarmFor = tag => alarms
      .filter(alarm => alarm.tag === tag && alarm.active)
      .sort((a, b) => a.priority - b.priority)[0];

    /* ---- Model ------------------------------------------------------------ */

    const ripple = i => 0.5 * Math.sin(i * 1.31) + 0.35 * Math.sin(i * 0.47 + 1);

    function resetTrends() {
      const fill = (value, noise) => Array.from({ length: TREND_POINTS }, (_, i) => value + noise * ripple(i));
      trends = { chws: fill(44.0, 0.12), fac: fill(8.32, 0.02), age: fill(1.2, 0.25) };
    }

    let sample = 0;
    function recordTrends() {
      sample += 1;
      const noisy = (value, noise) => value + noise * ripple(sample + TREND_POINTS);
      trends.chws.push(state.stale ? trends.chws[trends.chws.length - 1] : noisy(state.chws, 0.12));
      trends.fac.push(noisy(state.fac, 0.02));
      trends.age.push(Math.max(0, noisy(state.age, 0.25)));
      Object.values(trends).forEach(series => series.shift());
    }

    function tick() {
      let settling = false;
      Object.keys(ANALOG).forEach(key => {
        const gap = target[key] - state[key];
        if (Math.abs(gap) > 0.02) {
          state[key] += gap * ANALOG[key];
          settling = true;
        } else {
          state[key] = target[key];
        }
      });

      const highActive = alarms.some(alarm => alarm.id === 'CHWS-HI' && alarm.active);
      if (state.chws > CHWS_HIGH) {
        if (!highActive) log('CHW supply passed its 46.0 °F high limit. Priority 3 alarm raised.');
        raise('CHWS-HI', 3, 'TT-101', 'CHW supply temp high');
      } else if (state.chws < CHWS_HIGH_CLEAR) {
        if (highActive) log('CHW supply back under 45.5 °F. High alarm cleared.');
        clear('CHWS-HI');
      }

      recordTrends();
      render();
      if (!settling && pendingSteps === 0) stopTicker();
    }

    function startTicker() {
      if (!ticker) ticker = window.setInterval(tick, TICK_MS);
    }
    function stopTicker() {
      window.clearInterval(ticker);
      ticker = null;
    }

    function reset() {
      timers.forEach(window.clearTimeout);
      timers = [];
      pendingSteps = 0;
      stopTicker();
      state = nominal();
      target = nominal();
      alarms = [];
      sample = 0;
      resetTrends();
    }

    function run(name) {
      reset();
      scenario = name;
      ui.scenarioButtons.forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.scenario === name));
      });
      const steps = SCENARIOS[name];
      resetStory();
      if (!steps) {
        render();
        return;
      }
      storyStart = performance.now();
      pendingSteps = steps.length;
      steps.forEach(([delay, step]) => {
        timers.push(window.setTimeout(() => {
          pendingSteps -= 1;
          log(step(state));
          if (pendingSteps === 0) showOutcome(name);
          render();
        }, delay));
      });
      startTicker();
    }

    /* ---- Rendering -------------------------------------------------------- */

    const clock = date => date.toLocaleTimeString([], { hour12: false });
    const percent = (value, min, max) => Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
    const priorityIcon = priority =>
      `<svg class="pri" width="20" height="20" aria-hidden="true"><use href="#pri-${priority}"></use></svg>` +
      `<span class="visually-hidden">Priority ${priority} alarm.</span>`;

    // Only touch the DOM when the markup actually changed, so the flash
    // animation on unacknowledged alarms is not restarted every tick.
    function paint(element, html) {
      if (lastHtml.get(element) === html) return;
      lastHtml.set(element, html);
      element.innerHTML = html;
    }

    function alarmStateText(alarm) {
      if (!alarm.active) return 'Cleared, not acknowledged';
      return alarm.acked ? 'Acknowledged' : 'Not acknowledged';
    }

    function renderAlarms() {
      const listed = [...alarms].sort((a, b) =>
        (a.acked - b.acked) || (a.priority - b.priority) || (b.time - a.time));

      paint(ui.counts, [1, 2, 3].map(priority => {
        const total = alarms.filter(alarm => alarm.priority === priority).length;
        return `<li${total ? '' : ' class="is-zero"'}>` +
          `<svg class="pri" width="20" height="20" aria-hidden="true"><use href="#pri-${priority}"></use></svg>` +
          `<span class="visually-hidden">Priority ${priority}:</span> <b>${total}</b></li>`;
      }).join(''));

      const rows = listed.slice(0, 3).map(alarm =>
        `<li class="alarm"${alarm.acked ? '' : ' data-unack'}${alarm.active ? '' : ' data-cleared'}>` +
        priorityIcon(alarm.priority) +
        `<time class="alarm-time">${clock(alarm.time)}</time>` +
        `<b class="alarm-tag">${alarm.tag}</b>` +
        `<span class="alarm-text">${alarm.text}</span>` +
        `<span class="alarm-state">${alarmStateText(alarm)}</span></li>`);
      if (!rows.length) rows.push('<li class="alarm alarm-none">No active alarms</li>');
      while (rows.length < 2) rows.push('<li class="alarm alarm-blank" aria-hidden="true"></li>');
      paint(ui.alarmRows, rows.join(''));

      ui.ack.disabled = !alarms.some(alarm => !alarm.acked);
    }

    function renderEquipment(display) {
      const stale = display.stale(state);
      paint(ui.equipment, display.equipment(state).map(item => {
        const alarm = alarmFor(item.tag);
        return `<li class="tile" data-mode="${modeOf(item.state)}"${stale ? ' data-stale' : ''}>` +
          `<span class="tile-top"><b class="tile-tag">${item.tag}</b>${alarm ? priorityIcon(alarm.priority) : ''}</span>` +
          `<span class="tile-name">${item.name}</span>` +
          `<span class="tile-state">${item.state}${stale ? ' <i class="stale-flag">stale</i>' : ''}</span>` +
          `<span class="tile-note">${item.note || '&nbsp;'}</span></li>`;
      }).join(''));
    }

    function renderMimic(display) {
      ui.mimicTitle.textContent = display.title;
      paint(ui.mimic, display.mimic(state));
    }

    function renderValues(display) {
      const stale = display.stale(state);
      paint(ui.values, display.values(state).map(item => {
        const alarm = alarmFor(item.tag);
        const rounded = Number(item.value.toFixed(item.dp));
        const outside = rounded < item.lo || rounded > item.hi;
        const mode = stale ? 'stale' : alarm ? 'alarm' : outside ? 'out' : 'normal';
        const from = percent(item.lo, item.min, item.max);
        const to = percent(item.hi, item.min, item.max);
        return `<li class="ind" data-mode="${mode}"${alarm ? ` data-pri="${alarm.priority}"` : ''}>` +
          `<div class="ind-head"><span class="ind-name">${item.name}</span>` +
          `<span class="ind-read">${alarm && !stale ? priorityIcon(alarm.priority) : ''}` +
          `<b class="ind-value">${item.value.toFixed(item.dp)}</b>${item.unit ? ` <span class="ind-unit">${item.unit}</span>` : ''}` +
          `${stale ? ' <i class="stale-flag">stale</i>' : ''}</span></div>` +
          `<div class="ind-track" aria-hidden="true" style="--from:${trim(from)}%;--span:${trim(to - from)}%;--at:${trim(percent(item.value, item.min, item.max))}%">` +
          `<i class="ind-band"></i><i class="ind-pointer"></i></div>` +
          `<div class="ind-scale" aria-hidden="true"><span>${item.min}</span><span>normal ${item.lo} to ${item.hi}</span><span>${item.max}</span></div></li>`;
      }).join(''));
    }

    function renderTrend(display) {
      const pen = display.trend;
      const series = trends[pen.key];
      const y = value => trim(100 - percent(value, pen.min, pen.max));
      const points = series.map((value, i) => `${trim((i / (TREND_POINTS - 1)) * 100)},${y(value)}`).join(' ');
      const latest = series[series.length - 1];
      const stale = display.stale(state);

      ui.trendTitle.textContent = `${pen.title}, last 30 s`;
      paint(ui.trend,
        `<div class="trend-y" aria-hidden="true"><span>${pen.max}</span><span>${pen.unit}</span><span>${pen.min}</span></div>` +
        `<div class="trend-plot"${stale ? ' data-stale' : ''}>` +
        `<svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="${pen.title} over the last 30 seconds. Latest value ${latest.toFixed(pen.dp)} ${pen.unit}${stale ? ', stale' : ''}.">` +
        `<rect class="trend-band" x="0" y="${y(pen.hi)}" width="100" height="${trim(y(pen.lo) - y(pen.hi))}"></rect>` +
        (pen.limit ? `<line class="trend-limit" x1="0" x2="100" y1="${y(pen.limit)}" y2="${y(pen.limit)}"></line>` : '') +
        `<polyline class="trend-line" points="${points}"></polyline></svg>` +
        (pen.limit ? `<span class="trend-limit-label" style="top:${y(pen.limit)}%">High limit ${pen.limit.toFixed(pen.dp)}</span>` : '') +
        `</div>` +
        `<div class="trend-x" aria-hidden="true"><span>30 s ago</span><span>Light band: normal range</span><span>now</span></div>`);
    }

    function renderTags(display) {
      const quality = display.stale(state) ? 'Bad_Stale' : 'Good';
      paint(ui.tagRows, display.tags(state).map(([path, value]) =>
        `<tr><td>${path}</td><td>${value}</td><td${quality === 'Good' ? '' : ' class="is-bad"'}>${quality}</td></tr>`).join(''));
    }

    function render() {
      const display = DISPLAYS[view];
      hmi.dataset.view = view;
      hmi.dataset.scenario = scenario;
      renderAlarms();
      renderMimic(display);
      renderEquipment(display);
      renderValues(display);
      renderTrend(display);
      renderTags(display);
    }

    /* ---- Controls --------------------------------------------------------- */

    function selectView(name, moveFocus = false) {
      if (!DISPLAYS[name]) return;
      view = name;
      ui.tabs.forEach(tab => {
        const selected = tab.dataset.view === name;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        if (selected) {
          ui.panel.setAttribute('aria-labelledby', tab.id);
          if (moveFocus) tab.focus();
        }
      });
      render();
    }

    ui.tabs.forEach((tab, position) => {
      tab.addEventListener('click', () => selectView(tab.dataset.view));
      tab.addEventListener('keydown', event => {
        const last = ui.tabs.length - 1;
        const destination = {
          ArrowRight: position === last ? 0 : position + 1,
          ArrowLeft: position === 0 ? last : position - 1,
          Home: 0,
          End: last
        }[event.key];
        if (destination === undefined) return;
        event.preventDefault();
        selectView(ui.tabs[destination].dataset.view, true);
      });
    });

    ui.scenarioButtons.forEach(button => {
      button.addEventListener('click', () => run(button.dataset.scenario));
    });

    ui.ack.addEventListener('click', acknowledge);

    // Compact by default: alarm banner and process diagram. Expanded adds values, trend, and tags.
    ui.expand.addEventListener('click', () => {
      const expanded = hmi.dataset.expanded !== 'true';
      hmi.dataset.expanded = String(expanded);
      ui.expand.setAttribute('aria-expanded', String(expanded));
      ui.expand.textContent = expanded ? 'Collapse demo' : 'Expand demo';
    });

    resetTrends();
    render();
  }
})();
