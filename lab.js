// This JavaScript file houses all content for Design & Frontend Lab.
// Initialization message
console.log("Welcome to Sagar Nayee's Design & Frontend Lab!");

// Future code for filtering cards or dynamic rendering can go here

// Site Structure Diagram
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';

mermaid.initialize({
  startOnLoad: false,
  securityLevel: 'loose'
});

function initDetailsArchitecture() {
  const detailsEl = document.getElementById('lab-details-accordion');
  const diagramEl = document.getElementById('architecture-diagram');
  if (!detailsEl || !diagramEl) return;

  let hasRendered = false;

  const renderDiagram = async () => {
    if (hasRendered) return;
    hasRendered = true;
    await mermaid.run({ nodes: [diagramEl] });
  };

  if (detailsEl.open) {
    renderDiagram();
  } else {
    detailsEl.addEventListener('toggle', () => {
      if (detailsEl.open) {
        renderDiagram();
      }
    });
  }
}

initDetailsArchitecture();
// END of Site Structure Diagram




