(() => {
  const initializedDiagrams = new WeakSet();

  function initializeDiagram(diagram) {
    const svg = diagram.querySelector("svg");
    if (!svg || initializedDiagrams.has(svg)) return;

    const viewBox = svg.viewBox.baseVal;
    if (!viewBox.width || !viewBox.height) return;

    const initialViewBox = {
      x: viewBox.x,
      y: viewBox.y,
      width: viewBox.width,
      height: viewBox.height
    };

    const setViewBox = ({ x, y, width, height }) => {
      svg.setAttribute("viewBox", `${x} ${y} ${width} ${height}`);
    };

    const zoom = (factor) => {
      const current = svg.viewBox.baseVal;
      const width = current.width * factor;
      const height = current.height * factor;
      const centerX = current.x + current.width / 2;
      const centerY = current.y + current.height / 2;

      setViewBox({
        x: centerX - width / 2,
        y: centerY - height / 2,
        width,
        height
      });
    };

    const controls = document.createElement("div");
    controls.className = "mermaid-controls";
    controls.setAttribute("role", "toolbar");
    controls.setAttribute("aria-label", "Diagram controls");

    [
      { label: "−", title: "Zoom out", action: () => zoom(1.25) },
      { label: "+", title: "Zoom in", action: () => zoom(0.8) },
      { label: "Fit", title: "Reset zoom", action: () => setViewBox(initialViewBox) }
    ].forEach(({ label, title, action }) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.title = title;
      button.setAttribute("aria-label", title);
      button.addEventListener("click", action);
      controls.appendChild(button);
    });

    diagram.appendChild(controls);
    svg.dataset.panZoomEnabled = "true";

    let pointerPosition;
    svg.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      pointerPosition = { x: event.clientX, y: event.clientY };
      svg.setPointerCapture(event.pointerId);
    });

    svg.addEventListener("pointermove", (event) => {
      if (!pointerPosition) return;

      const current = svg.viewBox.baseVal;
      const bounds = svg.getBoundingClientRect();
      const deltaX = (event.clientX - pointerPosition.x) * current.width / bounds.width;
      const deltaY = (event.clientY - pointerPosition.y) * current.height / bounds.height;

      setViewBox({
        x: current.x - deltaX,
        y: current.y - deltaY,
        width: current.width,
        height: current.height
      });
      pointerPosition = { x: event.clientX, y: event.clientY };
    });

    const stopPanning = () => {
      pointerPosition = undefined;
    };
    svg.addEventListener("pointerup", stopPanning);
    svg.addEventListener("pointercancel", stopPanning);

    svg.addEventListener("wheel", (event) => {
      event.preventDefault();
      zoom(event.deltaY < 0 ? 0.9 : 1.1);
    }, { passive: false });

    initializedDiagrams.add(svg);
  }

  function scanDiagrams(root) {
    if (root.matches && root.matches(".mermaid")) initializeDiagram(root);
    root.querySelectorAll?.(".mermaid").forEach(initializeDiagram);
  }

  document$.subscribe(({ content }) => scanDiagrams(content));

  new MutationObserver(() => scanDiagrams(document))
    .observe(document.body, { childList: true, subtree: true });

  scanDiagrams(document);
})();
