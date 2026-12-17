const express = require("express")
const app = express()
const cors = require("cors")

app.use(cors())
app.use(express.static("dist"))
app.use(express.json())


const requestLogger = (req, res, next) => {
  console.log("Method:", req.method)
  console.log("Path:", req.path)
  console.log("Body:", req.body)
  console.log("...")
  next()
}

app.use(requestLogger)

let notes = [
  {
    id: "1",
    content: "HTML is easy",
    important: true
  },
  {
    id: "2",
    content: "Browser can execute only JavaScript",
    important: false
  },
  {
    id: "3",
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true
  }
]

app.get("/", (req, res) => {
  res.send("Hello World")
})

app.get("/api/notes", (req, res) => {
  res.json(notes)
})

app.get("/api/notes/:id", (req, res) => {
  const id = req.params.id
  const note = notes.find((note) => note.id == id)
  if (note) {
    res.json(note)
  } else {
    res.status(404).end()
  }
})

app.delete("/api/notes/:id", (req, res) => {
  const id = req.params.id
  notes = notes.filter((note) => note.id !== id)
  res.status(204).end()
})

const generatedId = () => {
  const maxId = Math.max(...notes.map(n => Number(n.id)))
  return maxId + 1
}

app.post("/api/notes", (req, res) => {
  
  if (!req.body.content) {
    return res.status(400).json({
      "error": "content missing"
    })
  }
  
  const note = {
    content: req.body.content,
    important: req.body.important || false,
    id: generatedId()
  }

  notes = notes.concat(note)

  res.status(201).json(note)

  console.log(req.headers)
  console.log(note)
})


const unknownEndpoint = (req, res) => {
    res.status(404).json({"error": "unknown endpoint"}).end()
}

app.use(unknownEndpoint)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})