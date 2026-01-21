# Random Story Generator

A fullstack web application that generates random stories using Python's random library with a beautiful, interactive frontend.

## 🚀 Quick Start

### GitHub → Server Deployment

```bash
# 1. Clone from GitHub
git clone https://github.com/yourusername/random-story-generator.git
cd random-story-generator

# 2. Run with one command
./run.sh

# Or just use docker-compose
docker-compose up -d --build

# Access at http://localhost:3000
```

### Jenkins CI/CD Deployment

```bash
# In Jenkins build steps, simply run:
docker-compose up --build -d

# Or use the provided script:
./jenkins-deploy.sh

# Application will be available on port 3000 (no conflict with Jenkins on 8080)
```

### Custom Port

```bash
./run.sh 4000  # Runs on port 4000
```

## 📁 Project Structure

```
random-story-generator/
├── app.py              # Flask backend
├── requirements.txt    # Python dependencies
├── Dockerfile         # Docker configuration
├── docker-compose.yml # Container orchestration
├── run.sh            # Simple run script
├── templates/
│   └── index.html    # Frontend template
└── static/
    ├── css/style.css # Styles
    └── js/script.js  # JavaScript
```

## 🎯 Features

- **Random Story Generation**: Unique stories from randomized elements
- **Beautiful UI**: Black & white theme with blue accents
- **Interactive**: Copy stories, counters, animations, confetti
- **Production Ready**: Docker containerized with Gunicorn
- **Health Checks**: Built-in monitoring endpoints

## 🔧 Management

```bash
# Start
./run.sh
# or
make run

# Stop
docker-compose down
# or
make stop

# View logs
docker-compose logs -f
# or
make logs

# Clean up
make clean
```

## 🌐 API Endpoints

- `GET /` - Main application
- `GET /health` - Health check
- `GET /api/generate-story` - Generate simple story
- `GET /api/generate-custom-story` - Generate detailed story

## 🛠 Tech Stack

- **Backend**: Python 3.11, Flask, Gunicorn
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Infrastructure**: Docker, Docker Compose

## 📝 Customization

Edit story elements in `app.py`:

```python
CHARACTERS = ["a brave knight", "a mysterious wizard", ...]
SETTINGS = ["in a magical forest", "in a distant galaxy", ...]
CONFLICTS = ["must find a lost treasure", ...]
RESOLUTIONS = ["and learns the true meaning of friendship", ...]
```

## 📄 License

MIT License

## 👨‍💻 Author

Made with ❤️ by Shubhranshu Pandey
