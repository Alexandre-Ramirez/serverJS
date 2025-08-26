import express from 'express';
import activities from './db/mock-activities.js'
import contacts from "./db/mock-contacts.mjs";

const app = express() //création instance app express
const port = 3000

app.get('/', (req, res) => {
    res.send('Bienvenue sur la page d\'accueil')
})

app.get('/api/activities', (req, res) => {
    res.json(activities)
})

app.get('/api/activities/id1', (req, res) => {
    const activity = activities.find(a => a.id === 1);
    res.json(activity);
});

app.use('/api/contacts', (req, res) => {
    res.json(contacts)
})

app.listen(port, () => {
    console.log(`Serveur Express en écoute sur http://localhost:3000`);
});