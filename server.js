const express = require('express')
const app = express()
const PORT = 3000
const sqlite3 = require('sqlite3').verbose()
const db = new sqlite3.Database('./database.db')

db.run(`
    CREATE TABLE IF NOT EXISTS tasks(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done BOOLEAN DEFAULT 0)
`)

db.run(`INSERT INTO tasks (title, done) VALUES (?, ?)`, ['Primeira tarefa', 0])


app.get('/', (req,res) =>{
    res.send('Servidor rodando')
})

app.get('/tasks', (req, res) =>{
    db.all(`SELECT * FROM tasks`, [], (err, rows) =>{
        if(err) return res.status(500).json({ error: err.message})
            res.json({rows})
    })
})

app.listen(PORT, () =>{
    console.log(`Servidor rodando na porta ${PORT}`)
})












