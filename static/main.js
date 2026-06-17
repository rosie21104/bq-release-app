document.addEventListener('DOMContentLoaded', function() {
  const notesList = document.getElementById('notesList');
  const refreshBtn = document.getElementById('refreshBtn');
  const spinner = document.getElementById('spinner');
  const tweetSection = document.getElementById('tweetSection');
  const selectedContent = document.getElementById('selectedContent');
  const tweetBtn = document.getElementById('tweetBtn');

  async function fetchNotes() {
    spinner.classList.remove('hidden');
    try {
      const res = await fetch('/api/notes');
      const data = await res.json();
      if (data.success) {
        renderNotes(data.notes);
      } else {
        alert('Error fetching notes: ' + data.error);
      }
    } catch (e) {
      alert('Network error: ' + e);
    } finally {
      spinner.classList.add('hidden');
    }
  }

  function renderNotes(notes) {
    notesList.innerHTML = '';
    notes.forEach((note, idx) => {
      const li = document.createElement('li');
      li.textContent = note.title || `Update ${idx + 1}`;
      li.dataset.content = note.content;
      li.dataset.title = note.title;
      li.addEventListener('click', () => {
        selectedContent.textContent = `${note.title}\n\n${note.content}`;
        tweetSection.classList.remove('hidden');
      });
      notesList.appendChild(li);
    });
  }

  refreshBtn.addEventListener('click', fetchNotes);

  tweetBtn.addEventListener('click', () => {
    const text = encodeURIComponent(selectedContent.textContent.trim());
    const twitterUrl = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(twitterUrl, '_blank');
  });

  // Initial load
  fetchNotes();
});
