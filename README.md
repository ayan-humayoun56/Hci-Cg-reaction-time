# Reaction Time Lab

A React-based cognitive and motor performance testing application for HCI (Human-Computer Interaction) research.

## Features

- **6-Phase State Machine**: READY → COUNTDOWN → RESPOND → FEEDBACK → COMPLETED
- **Stimulus Types**: Random letters (A-Z, excluding A and D) or digits (0-9)
- **Keyboard & Button Input**: Respond using keyboard (A/D keys) or on-screen buttons
- **Performance Metrics**: Tracks reaction time, accuracy, fastest/slowest responses
- **Minimal UI Design**: Plain white, neutral design with no gradients or decorative elements
- **Google Fonts**: Poppins (base typography) and Montserrat (titles and large text)

## Project Structure

```
HCI_Reaction_Time/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── ReactionTimeLab.js  # Main component (state machine, logic)
│   │   └── ReactionTimeLab.css # Component styling
│   ├── styles/
│   │   └── globals.css         # Global styles, font imports
│   ├── App.js                  # Root component
│   └── index.js                # React entry point
├── package.json                # Dependencies and scripts
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## Installation

1. Navigate to the project directory:
```bash
cd /home/ayan/Desktop/HCI_Reaction_Time
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000` in your default browser.

## How to Use

1. **Ready Phase**: Press the SPACE bar to begin the trial
2. **Countdown**: A 3-2-1 countdown is displayed, followed by "Go!"
3. **Respond Phase**: A stimulus (letter or digit) appears on screen
   - Press **A** or click the "A ALPHABET" button for letters
   - Press **D** or click the "D DIGIT" button for digits
4. **Feedback**: Results are displayed (Correct/Wrong) with reaction time
5. **Repeat**: 10 trials per session
6. **Summary**: Final statistics including average RT, accuracy, and performance notes

## Technical Details

### State Machine

- **READY**: Initial state, waiting for spacebar input
- **COUNTDOWN**: 3-2-1-Go sequence (800ms each, 400ms for "Go!")
- **RESPOND**: Stimulus displayed, recording reaction time
- **FEEDBACK**: Result display (900ms)
- **COMPLETED**: Session summary with statistics

### Data Tracked

Each trial records:
- `stimulus`: The character shown
- `stimulusType`: "letter" or "digit"
- `keyPressed`: "a" or "d"
- `correct`: Boolean indicating correct response
- `rt`: Reaction time in milliseconds

### Styling Specifications

- **Fonts**: Poppins (400, 500) + Montserrat (600, 700)
- **Colors**: 
  - Primary text: `#1a1a2e`
  - Muted text: `#888`
  - Correct feedback: `#2d6a2d` (dark green)
  - Wrong feedback: `#b33030` (dark red)
  - Borders: `#e0e0e0`
- **Grid Background**: `background-size: 28px 28px` with `rgba(100,120,180,0.15)` lines

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge) with JavaScript enabled.

## License

Created for HCI research purposes.
