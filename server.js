require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// banco de dados em memory
const users = [];

function emailValid(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);
}

function telephoneValid(telephone) {
    const telephoneRegex = /^\d{10,11}$/;

    return telephoneRegex.test(telephone);
}

function validateUser(req, res, next) {
    const { name, email, telephone, description } = req.body;

    if (!name || name.length < 3) {
        return res.status(400).json({ error: 'O nome deve conter pelo menos 3 caracteres' });
    }

    if (!email || !emailValid(email)) {
        return res.status(400).json({ error: 'Email inválido' });
    }

    if (!telephone || !telephoneValid(telephone)) {
        return res.status(400).json({ error: 'Telefone inválido. Deve conter apenas números e ter entre 10 e 11 dígitos' });
    }

    if (description && description.length > 500) {
        return res.status(400).json({ error: 'A descrição deve conter no máximo 500 caracteres' })
    }

    next();
}

// function para create um novo user
function createUser(req, res) {
    const { id, name, email, telephone, description } = req.body;

    if (!id || !name || !email || !telephone || !description) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    const user = {
        id: users.length + 1,
        name: req.body.name,
        email: req.body.email,
        telephone: req.body.telephone,
        description: req.body.description
    }

    users.push(user);

    res.status(201).json({ message: 'Usuario criado com sucesso!' })
}

app.post('/users', validateUser, createUser);

app.get('/list/users', (req, res) => {
    res.json(users);
})

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
})