const express = require('express');
const router = express.Router();
const Note = require('../models/Note');

// GET /notes - выбрать и вернуть все заметки
router.get('/notes', async (req, res) => {
    try {
        const notes = await Note.find();
        if (notes.length === 0) {
            return res.status(404).json({ message: 'No notes found' });
        }
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET /note/:id - выбрать и вернуть заметку по id
router.get('/note/:id', async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        res.status(200).json(note);
    } catch (error) {
        res.status(404).json({ message: 'Note not found' });
    }
});

// GET /note/read/:title - выбрать и вернуть заметку по названию
router.get('/note/read/:title', async (req, res) => {
    try {
        const note = await Note.findOne({ title: req.params.title });
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /note/ - создать и вернуть заметку
router.post('/note', async (req, res) => {
    try {
        const { title, content } = req.body;
        
        if (!title || !content) {
            return res.status(400).json({ message: 'Title and content are required' });
        }

        const existingNote = await Note.findOne({ title });
        if (existingNote) {
            return res.status(409).json({ message: 'Note with this title already exists' });
        }

        const note = new Note({
            title,
            content
        });

        const savedNote = await note.save();
        res.status(201).json(savedNote);
    } catch (error) {
        if (error.code === 11000) {
            res.status(409).json({ message: 'Note with this title already exists' });
        } else {
            res.status(500).json({ message: error.message });
        }
    }
});

// PUT /note/:id - изменить заметку
router.put('/note/:id', async (req, res) => {
    try {
        const { title, content } = req.body;
        const updateData = { 
            content,
            changed: Date.now()
        };

        if (title) {
            const existingNote = await Note.findOne({ title });
            if (existingNote && existingNote._id.toString() !== req.params.id) {
                return res.status(409).json({ message: 'Note with this title already exists' });
            }
            updateData.title = title;
        }

        const note = await Note.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        res.status(204).send();
    } catch (error) {
        if (error.code === 11000) {
            res.status(409).json({ message: 'Note with this title already exists' });
        } else {
            res.status(500).json({ message: error.message });
        }
    }
});

// DELETE /note/:id - удалить заметку
router.delete('/note/:id', async (req, res) => {
    try {
        const note = await Note.findByIdAndDelete(req.params.id);
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;