# 3D Plant Cell Prototype

An interactive 3D visualization of a plant cell designed for Class 9 NCERT biology students. The project uses Three.js to render the cell and its organelles in a web browser, with labels and an information panel for exploring each structure.

**Live demo:** https://plant-cell-prototype.onrender.com/

## Features

- Interactive 3D plant cell model
- Detailed plant cell organelles and structures
- Clickable organelles with names, categories, and descriptions
- Toggleable rotation and organelle labels
- Orbit controls for rotating and zooming the model
- Responsive two-panel interface

## Included Structures

The model includes the cell wall, plasma membrane, cytoplasm, nucleus, mitochondria, chloroplasts, Golgi apparatus, endoplasmic reticulum, central vacuole, lysosomes, ribosomes, and additional structures.

## Controls

- **Rotate:** Drag the 3D view with the mouse.
- **Zoom:** Use the mouse wheel or trackpad.
- **Pause/Resume:** Stop or restart automatic rotation.
- **Hide/Show Labels:** Toggle organelle labels and pointer lines.
- **Inspect:** Click an organelle to view details about it.
- **Reset:** Use the reset selection button to close the detail card.

## Technology

- Python and Flask
- HTML, CSS, and JavaScript
- Three.js
- Three.js OrbitControls
- Three.js CSS2DRenderer
- Gunicorn

## Local Setup

### Prerequisites

- Python 3.9 or newer
- A modern browser with WebGL support

### Run locally

```bash
git clone https://github.com/lobhasramatkar8888/Botany.git
cd Botany
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000` in a browser.

On Windows, activate the virtual environment with:

```bash
.venv\Scripts\activate
```

## Deployment

The application can be deployed on Render or another Python hosting platform with:

```bash
pip install -r requirements.txt
gunicorn app:app
```

The live deployment is available at https://plant-cell-prototype.onrender.com/.

## Project Structure

```text
Botany/
├── app.py                  # Flask application entry point
├── requirements.txt        # Python dependencies
├── templates/
│   └── index.html          # Main page template
├── static/
│   ├── css/
│   │   └── style.css       # Interface and label styles
│   └── js/
│       ├── main.js         # Scene setup and interactions
│       ├── modules/        # Individual plant cell structures
│       └── utils/          # Label and rendering helpers
└── references/
    └── plantcell.webp      # Reference plant cell image
```

