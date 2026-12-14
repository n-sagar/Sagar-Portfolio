## Design & Frontend Lab

Welcome to my Design & Frontend Lab! This space serves as an interactive playground where I experiment with custom web components, frontend mechanics, micro-interactions, and mini-games.

Take a look around, explore the builds, and reach out with any feedback or ideas. I'm always looking to refine my work and build better user experiences!

## Site Architecture

<!-- Site Architecture diagram generated via GitDiagram and customized for dark-mode contrast -->

```mermaid
%%{init: {'theme': 'base', 'themeVariables': { 'primaryTextColor': '#f8fafc', 'clusterTitleColor': '#ffffff', 'edgeLabelBackground': '#334155', 'lineColor': '#94a3b8', 'clusterBkg': '#1e293b', 'clusterBorder': '#475569' }}}%%

flowchart TD
  visitor(("Visitor"))
  resume["Resume PDF"]

  subgraph active["Active &amp; Featured Builds"]
    direction TB

    subgraph lab["Design Lab — Active Sandbox"]
      lab_page["Lab Landing Page<br/>[index.html]"]
      lab_styles["Lab Styling<br/>[lab.css]"]
      lab_script["Lab Script<br/>[lab.js]"]
    end

    subgraph game["Bee Flyer — Interactive Experiment"]
      game_page["Game Page<br/>[index.html]"]
      game_styles["Game Styling<br/>[style.css]"]
      game_engine["Game Engine<br/>[game.js]"]
    end
  end

  legacy["Legacy Portfolio<br/>[portfolio-v1/ archive]"]

  visitor -->|"explores"| lab_page
  lab_page -.->|"uses"| lab_styles
  lab_page -.->|"loads"| lab_script

  visitor -->|"plays"| game_page
  game_page -.->|"uses"| game_styles
  game_page -.->|"runs"| game_engine
  game_engine -->|"game over link"| resume

  visitor -.->|"archives"| legacy

  click lab_page "[https://github.com/n-sagar/sagar-portfolio/blob/main/index.html](https://github.com/n-sagar/sagar-portfolio/blob/main/index.html)"
  click lab_styles "[https://github.com/n-sagar/sagar-portfolio/blob/main/lab.css](https://github.com/n-sagar/sagar-portfolio/blob/main/lab.css)"
  click lab_script "[https://github.com/n-sagar/sagar-portfolio/blob/main/lab.js](https://github.com/n-sagar/sagar-portfolio/blob/main/lab.js)"
  click game_page "[https://github.com/n-sagar/sagar-portfolio/blob/main/experiments/bee-flyer/index.html](https://github.com/n-sagar/sagar-portfolio/blob/main/experiments/bee-flyer/index.html)"
  click game_engine "[https://github.com/n-sagar/sagar-portfolio/blob/main/experiments/bee-flyer/game.js](https://github.com/n-sagar/sagar-portfolio/blob/main/experiments/bee-flyer/game.js)"
  click legacy "[https://github.com/n-sagar/sagar-portfolio/tree/main/portfolio-v1](https://github.com/n-sagar/sagar-portfolio/tree/main/portfolio-v1)"

%%Colors styles for big box content%%
  style active fill:#162032,stroke:#64748b,stroke-width:1.5px,color:#ffffff
  style lab fill:#0d2238,stroke:#38bdf8,stroke-width:1.5px,color:#e0f2fe
  style game fill:#2e1a05,stroke:#fbbf24,stroke-width:1.5px,color:#fef3c7

  classDef activeGroup fill:#1e293b,stroke:#64748b,stroke-width:1.5px,color:#f8fafc
  classDef blue fill:#0f2942,stroke:#38bdf8,stroke-width:2px,color:#e0f2fe,rx:10px,ry:10px
  classDef amber fill:#3b2106,stroke:#fbbf24,stroke-width:2px,color:#fef3c7,rx:10px,ry:10px
  classDef muted fill:#1e293b,stroke:#64748b,stroke-dasharray:4 4,color:#cbd5e1,rx:10px,ry:10px
  classDef indigo fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#e0e7ff,rx:10px,ry:10px

  class active activeGroup
  class lab_page,lab_styles,lab_script blue
  class game_page,game_styles,game_engine amber
  class legacy muted
  class visitor,resume indigo
```
