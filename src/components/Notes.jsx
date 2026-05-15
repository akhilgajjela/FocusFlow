import { useState } from 'react'

import '../styles/notes.css'

function Notes() {

  const [note, setNote] = useState('')

  const [notes, setNotes] = useState([])

  function addNote() {

    if(note.trim() === '') return

    setNotes([
      ...notes,
      note
    ])

    setNote('')
  }

  return (

    <div className="notes-card">

      <h3>
        Notes
      </h3>

      <textarea
        placeholder="Write a note..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button onClick={addNote}>
        Save Note
      </button>

      <div className="notes-list">

        {
          notes.slice(-2).map((item, index) => (

            <div
              className="note-item"
              key={index}
            >
              {item}
            </div>

          ))
        }

      </div>

    </div>

  )
}

export default Notes