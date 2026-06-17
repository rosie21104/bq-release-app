from flask import Flask, render_template, jsonify
import requests
import xml.etree.ElementTree as ET

app = Flask(__name__)

RELEASE_NOTES_URL = "https://docs.cloud.google.com/feeds/bigquery-release-notes.xml"

def fetch_release_notes():
    resp = requests.get(RELEASE_NOTES_URL)
    resp.raise_for_status()
    root = ET.fromstring(resp.content)
    # Parse Atom feed entries
    ns = {'atom': 'http://www.w3.org/2005/Atom'}
    notes = []
    for entry in root.findall('atom:entry', ns):
        title = entry.find('atom:title', ns).text if entry.find('atom:title', ns) is not None else ''
        content = entry.find('atom:content', ns).text if entry.find('atom:content', ns) is not None else ''
        updated = entry.find('atom:updated', ns).text if entry.find('atom:updated', ns) is not None else ''
        notes.append({
            'title': title,
            'content': content,
            'updated': updated
        })
    # Sort newest first
    notes.sort(key=lambda x: x.get('updated', ''), reverse=True)
    return notes

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/notes')
def api_notes():
    try:
        notes = fetch_release_notes()
        return jsonify({'success': True, 'notes': notes})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    # Debug mode for development
    app.run(debug=True, host='0.0.0.0', port=5000)
