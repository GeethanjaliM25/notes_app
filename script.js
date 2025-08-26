const noteInput = document.getElementById('noteInput');
const notesContainer = document.getElementById('notesContainer');

function getNotes() {
  const notes = localStorage.getItem('notes');
  return notes ? JSON.parse(notes) : [];
}

function saveNotes(notes) {
  localStorage.setItem('notes', JSON.stringify(notes));
}

function showNotes() {
  const notes = getNotes();
  notesContainer.innerHTML = '';

  notes.forEach((note, index) => {
    const noteDiv = document.createElement('div');
    noteDiv.className = 'note';
    noteDiv.innerHTML = `
      ${note}
      <button onclick="deleteNote(${index})">Delete</button>
    `;
    notesContainer.appendChild(noteDiv);
  });
}

function addNote() {
  const noteText = noteInput.value.trim();
  if (noteText === '') return alert('Please write something!');
  
  const notes = getNotes();
  notes.push(noteText);
  saveNotes(notes);
  noteInput.value = '';
  showNotes();
}

function deleteNote(index) {
  const notes = getNotes();
  notes.splice(index, 1);
  saveNotes(notes);
  showNotes();
}

showNotes(); // load notes on page load
