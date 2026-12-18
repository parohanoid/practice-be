const mongoose = require('mongoose')

if (process.argv.length < 3) {
    console.log("Give password as argument")
    process.exit()
}

const password = process.argv[2]
const url = `mongodb+srv://rohanpanchal76_db_user:${password}@cluster0.3d9x5a9.mongodb.net/notesApp?retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery', false)

mongoose.connect(url, { family: 4 })

const noteSchema = new mongoose.Schema({
    content: String,
    important: Boolean
})

const Note = mongoose.model('Note', noteSchema)

// const note = new Note({
//     content: 'Hell Yeah',
//     important: true
// })

// note.save().then(() => {
//     console.log('Note Saved')
//     mongoose.connection.close()
// })

Note.find({}).then(result => {
    result.forEach(note => {
        console.log(note)
    })
    mongoose.connection.close()
})
