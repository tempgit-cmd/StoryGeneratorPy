from flask import Flask, jsonify, render_template
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

# Story templates and components
CHARACTERS = [
    "a brave knight", "a mysterious wizard", "a clever thief", "a kind princess",
    "a grumpy dragon", "a wise old owl", "a mischievous fairy", "a lonely giant",
    "a curious cat", "a talking tree", "a space explorer", "a time traveler"
]

SETTINGS = [
    "in a magical forest", "in a distant galaxy", "in an ancient castle",
    "in a bustling city", "on a mysterious island", "in a hidden cave",
    "in a floating cloud city", "in an underwater kingdom", "in a desert oasis",
    "in a snowy mountain", "in a parallel dimension", "in a steampunk world"
]

CONFLICTS = [
    "must find a lost treasure", "needs to save their village", "discovers a dark secret",
    "loses their magical powers", "gets trapped in time", "must solve an ancient riddle",
    "faces their greatest fear", "must choose between love and duty", "discovers they're not human",
    "must stop an evil plot", "gets cursed by a witch", "finds a mysterious portal"
]

RESOLUTIONS = [
    "and learns the true meaning of friendship", "and discovers their inner strength",
    "and finds love in an unexpected place", "and saves the day with wit and courage",
    "and realizes the journey was more important than the destination",
    "and becomes a legend told for generations", "and finds peace at last",
    "and discovers that home was always in their heart", "and learns to believe in magic again",
    "and finds that sometimes the best adventures are the ones we share"
]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/generate-story', methods=['GET'])
def generate_story():
    """Generate a random story using random library"""
    character = random.choice(CHARACTERS)
    setting = random.choice(SETTINGS)
    conflict = random.choice(CONFLICTS)
    resolution = random.choice(RESOLUTIONS)
    
    story = f"Once upon a time, {character} lived {setting}. One day, they {conflict} {resolution}."
    
    return jsonify({
        'story': story,
        'character': character,
        'setting': setting,
        'conflict': conflict,
        'resolution': resolution
    })

@app.route('/api/generate-custom-story', methods=['GET'])
def generate_custom_story():
    """Generate a more detailed random story"""
    # Add some randomness to story length and complexity
    num_sentences = random.randint(3, 6)
    
    character = random.choice(CHARACTERS)
    setting = random.choice(SETTINGS)
    conflict = random.choice(CONFLICTS)
    resolution = random.choice(RESOLUTIONS)
    
    # Additional story elements
    adjectives = ["mysterious", "ancient", "magical", "dangerous", "beautiful", "hidden", "powerful"]
    actions = ["discovered", "encountered", "stumbled upon", "was given", "inherited", "found"]
    objects = ["a glowing crystal", "an old map", "a talking sword", "a magic potion", 
              "a golden key", "a mysterious book", "a enchanted ring"]
    
    story_parts = [
        f"In a land far away, {character} lived {setting}.",
        f"One fateful day, they {random.choice(actions)} {random.choice(objects)}.",
        f"This led them on a quest where they {conflict}."
    ]
    
    # Add random middle parts
    if num_sentences > 3:
        middle_parts = [
            f"Along the way, they met a {random.choice(adjectives)} stranger.",
            f"They had to overcome a {random.choice(adjectives)} challenge.",
            f"The journey tested their courage and wisdom."
        ]
        story_parts.extend(random.sample(middle_parts, num_sentences - 3))
    
    story_parts.append(f"In the end, they {resolution}")
    
    return jsonify({
        'story': ' '.join(story_parts),
        'elements': {
            'character': character,
            'setting': setting,
            'conflict': conflict,
            'resolution': resolution
        }
    })

@app.route('/health')
def health_check():
    """Health check endpoint for Docker"""
    return jsonify({'status': 'healthy', 'service': 'Random Story Generator'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', debug=False, port=5000)