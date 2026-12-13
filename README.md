## Design & Frontend Lab

Welcome to my Design & Frontend Lab! This space serves as an interactive playground where I experiment with custom web components, frontend mechanics, micro-interactions, and mini-games.

Take a look around, explore the builds, and feel free to reach out if you have any feedback or ideas. I'm always looking to refine my work and build better user experiences!

## Site Architecture

```mermaid
flowchart TD
    ```mermaid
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

  classDef activeGroup fill:#f8fafc,stroke:#64748b,stroke-width:1.5px,color:#0f172a
  classDef blue fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#172554
  classDef amber fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f
  classDef muted fill:#f1f5f9,stroke:#94a3b8,stroke-dasharray:4 4,color:#475569
  classDef indigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:2px,color:#312e81

  class active activeGroup
  class lab_page,lab_styles,lab_script blue
  class game_page,game_styles,game_engine amber
  class legacy muted
  class visitor,resume indigo
```
```
