const addBtn = document.getElementById("addNote")
const container = document.getElementById("notesContainer")

let notes = JSON.parse(localStorage.getItem("notes")) || []

function saveNotes(){
    localStorage.setItem("notes", JSON.stringify(notes))
}

function renderNotes(){

    container.innerHTML = ""

    notes.forEach((note,index)=>{

        const div = document.createElement("div")
        div.className="note"

        const textarea = document.createElement("textarea")
        textarea.value = note

        textarea.oninput = function(){
            notes[index] = textarea.value
            saveNotes()
        }

        const del = document.createElement("span")
        del.innerText = "❌"
        del.className="delete"

        del.onclick = function(){
            notes.splice(index,1)
            saveNotes()
            renderNotes()
        }

        div.appendChild(textarea)
        div.appendChild(del)

        container.appendChild(div)

    })
}

addBtn.onclick = function(){

    notes.push("")
    saveNotes()
    renderNotes()

}

renderNotes()