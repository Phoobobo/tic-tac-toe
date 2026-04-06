# Tic-Tac-Toe

A clean, browser-based two-player Tic-Tac-Toe game built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build step.

## Features

- Responsive 3×3 grid that works on mobile and desktop
- Current-player indicator (X starts, then alternates)
- Win detection with highlighted winning line
- Draw detection
- Restart button to reset the board
- Accessible: cells are `<button>` elements, fully keyboard-navigable (Tab, Enter, Space)

## Usage

Open `index.html` directly in any modern browser — no server required.

```bash
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

## Project structure

```
tic-tac-toe/
├── index.html   # Markup and page shell
├── style.css    # Styles (responsive, animated win highlight)
├── app.js       # Game logic (state, win/draw detection, DOM updates)
├── README.md
├── LICENSE
└── .gitignore
```

## License

MIT — see [LICENSE](LICENSE).
