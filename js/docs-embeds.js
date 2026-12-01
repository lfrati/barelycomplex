/*
 * Add an inline example with either data-p5="FULL_SKETCH_URL" or
 * data-shader="relative/path/to/example.frag" on .embed-viewport.
 * Optional: data-title, data-width (800), data-height (600).
 * Local shaders use Shadertoy-style mainImage(), iTime, and iResolution.
 */
(() => {
  const playerURL = new URL("../docs/shader.html", document.currentScript.src);
  const examples = new Map();

  function update(example) {
    const shouldRun = example.visible && !document.hidden;
    if (shouldRun && !example.frame) {
      const frame = document.createElement("iframe");
      frame.title = example.title;
      frame.width = example.width;
      frame.height = example.height;
      frame.allow = example.allow;
      frame.allowFullscreen = true;
      frame.style.width = `${example.width}px`;
      frame.style.height = `${example.height}px`;
      frame.src = example.source;
      example.frame = frame;
      example.viewport.append(frame);
      example.fit();
    } else if (!shouldRun && example.frame) {
      example.frame.remove();
      example.frame = null;
    }
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const example = examples.get(entry.target);
      example.visible = entry.isIntersecting;
      update(example);
    }
  }, { threshold: 0 });

  for (const viewport of document.querySelectorAll(".embed-viewport")) {
    let source = viewport.dataset.p5 || viewport.dataset.src;
    if (viewport.dataset.shader) {
      const shaderPlayer = new URL(playerURL);
      shaderPlayer.searchParams.set("shader", new URL(viewport.dataset.shader, document.baseURI).href);
      source = shaderPlayer.href;
    }
    if (!source) continue;

    const example = {
      viewport,
      source,
      title: viewport.dataset.title || "Interactive example",
      width: Number(viewport.dataset.width) || 800,
      height: Number(viewport.dataset.height) || 600,
      allow: viewport.dataset.allow || (viewport.dataset.p5 ? "autoplay; fullscreen" : "fullscreen"),
      frame: null,
      visible: false,
    };
    example.fit = () => {
      const scale = viewport.clientWidth / example.width;
      viewport.style.height = `${example.height * scale}px`;
      if (example.frame) example.frame.style.transform = `scale(${scale})`;
    };
    examples.set(viewport, example);
    example.fit();
    new ResizeObserver(example.fit).observe(viewport);
    observer.observe(viewport);
  }

  document.addEventListener("visibilitychange", () => {
    for (const example of examples.values()) update(example);
  });
})();
