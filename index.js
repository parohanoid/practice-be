require('dotenv').config()
const express = require("express")
const app = express()
const Note = require("./models/note")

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

app.get("/", (req, res) => {
    res.send("Hello World")
})

app.get("/api/notes", (req, res) => {
    Note.find({}).then(result => {
        res.json(result)
    })
})

app.get("/api/notes/:id", (req, res, next) => {
    Note.findById(req.params.id).then(note => {
        if (note) {
            res.json(note)
        } else {
            res.status(404).end()
        }
    }).catch(error => {
        next(error)
    })
})

app.delete("/api/notes/:id", (req, res, next) => {
    Note.findByIdAndDelete(req.params.id)
        .then(result => res.status(204).end())
        .catch(error => next(error))
})

app.post("/api/notes", (req, res, next) => {

    const note = new Note({
        content: req.body.content,
        important: req.body.important || false,
    })

    note.save()
        .then(result => {
            res.json(result)
        })
        .catch(e => next(e))
})

app.put("/api/notes/:id", (req, res, next) => {
    Note.findById(req.params.id)
        .then(note => {
            if (!note) {
                return res.status(404).end()
            }

            note.content = req.body.content
            note.important = req.body.important ?? note.important

            note.save().then(result => {
                console.log(result)
                res.json(result)
            })
        })
        .catch(e => next(e))
})


const unknownEndpoint = (req, res) => {
    res.status(404).json({ "error": "unknown endpoint" }).end()
}
app.use(unknownEndpoint)

const errorHandler = (error, req, res, next) => {
    console.log(error)

    if (error.name === 'CastError') {
        return res.status(400).json({error: 'Malformed id'})
    } else if (error.name === 'ValidationError') {
        return res.status(400).json({error: error.message})
    }

    next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})