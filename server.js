const express = require('express');
const db = require('./database');

const app = express();

app.use(express.json());
app.use(express.static('public'));

// CREATE - Add student
app.post('/students', (req, res) => {
    const { name, email, department } = req.body;

    if (!name || !email || !department) {
        return res.status(400).json({
            message: 'All fields are required'
        });
    }

    db.run(
        'INSERT INTO students (name, email, department) VALUES (?, ?, ?)',
        [name, email, department],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({
                id: this.lastID,
                name,
                email,
                department
            });
        }
    );
});

// READ - Get all students
app.get('/students', (req, res) => {
    db.all('SELECT * FROM students', [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// UPDATE - Edit student
app.put('/students/:id', (req, res) => {
    const { name, email, department } = req.body;

    db.run(
        'UPDATE students SET name = ?, email = ?, department = ? WHERE id = ?',
        [name, email, department, req.params.id],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (this.changes === 0) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.json({ message: 'Student updated successfully' });
        }
    );
});

// DELETE - Remove student
app.delete('/students/:id', (req, res) => {
    db.run(
        'DELETE FROM students WHERE id = ?',
        [req.params.id],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (this.changes === 0) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.json({ message: 'Student deleted successfully' });
        }
    );
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
