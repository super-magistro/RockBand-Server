// Importation des modules nécessaires
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';

// Détermination des chemins de fichiers pour l'utilisation d'ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Initialisation de l'application Express et du serveur HTTP
const app = express();// Middleware pour activer CORS uniquement pour un domaine de confiance
// Middleware pour activer CORS uniquement pour un domaine de confiance
const corsOptions = {
    origin: 'http://localhost:3000' // À remplacer par le domaine de confiance en production
};
app.use(cors(corsOptions));

const server = http.createServer(app);

// Initialisation de Socket.IO avec configuration CORS
const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

// Stockage des utilisateurs connectés et de leurs positions
const connectedUsers = new Map();

// Middleware pour activer CORS sur toutes les routes
app.use(cors());
// Middleware pour servir les fichiers statiques du dossier 'public'
app.use(express.static('public'));

/**
 * Route principale : sert le fichier index.html.
 * Gestion des erreurs ajoutée pour capturer les problèmes lors de l'envoi du fichier.
 */
app.get('/', (req, res) => {
    try {
        res.sendFile(join(__dirname, 'public', 'index.html'));
    } catch (error) {
        res.status(500).send('Erreur lors du chargement de la page principale.');
    }
});

/**
 * Gestion des connexions Socket.IO.
 * - Ajoute l'utilisateur connecté avec une position aléatoire.
 * - Envoie la liste des utilisateurs au nouveau client.
 * - Informe les autres clients de la nouvelle connexion.
 * - Gère la déconnexion et le déplacement des utilisateurs.
 */
io.on('connection', (socket) => {
    // Génère une position aléatoire pour le nouvel utilisateur
    const crypto = window.crypto || window.msCrypto;
    let array = new Uint32Array(2);
    crypto.getRandomValues(array);
    let randomX = (array[0] % 400) + 50; // 50-450
    let randomY = (array[1] % 400) + 50; // 50-450

    // Ajoute l'utilisateur à la liste des connectés
    connectedUsers.set(socket.id, {
        id: socket.id,
        xpos: randomX,
        ypos: randomY
    });

    // Envoie la liste actuelle des utilisateurs au nouveau client
    socket.emit('users_list', Array.from(connectedUsers.values()));

    // Informe les autres clients de la nouvelle connexion
    socket.broadcast.emit('user_connected', connectedUsers.get(socket.id));

    /**
     * Gestion de la déconnexion d'un utilisateur.
     * Supprime l'utilisateur de la liste et informe les autres clients.
     */
    socket.on('disconnect', () => {
        connectedUsers.delete(socket.id);
        socket.broadcast.emit('user_disconnected', { id: socket.id });
    });

    /**
     * Gestion du déplacement d'un utilisateur.
     * Met à jour la position côté serveur et diffuse aux autres clients.
     */
    socket.on('movement', (data) => {
        // Mise à jour de la position de l'utilisateur si existant
        if (connectedUsers.has(socket.id)) {
            connectedUsers.get(socket.id).xpos = data.xpos;
            connectedUsers.get(socket.id).ypos = data.ypos;
        }

        // Diffuse la nouvelle position aux autres clients
        socket.broadcast.emit('update_movement', {
            id: socket.id,
            xpos: data.xpos,
            ypos: data.ypos
        });
    });
});

// Exportation de l'application et du serveur pour les tests et la production
export { app, server };
export default app;