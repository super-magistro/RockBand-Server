# Projet Virtualisation (RockBand Server)

⚠️ **Note importante :** Suite à l'impossibilité de joindre le cluster Kubernetes de l'IUT (problème de timeout réseau), nous fournissons ici la version **conteneurisée (Docker)** du projet qui est fonctionnelle en local. ([voir la note ci-dessous](#-note-sur-le-déploiement))

## 👥 Membres du Binome

* **Romain Guillon** (ns-2025-rguill01)
* **Wilson Maillard**

## 🔗 Dépôt Git

* **URL :** `[https://forge.iut-larochelle.fr/labs-iut-info/etudiants/y2/ns-2025-rguill01.git]`

## 🐳 Installation et Lancement (Docker)

Le projet est conçu pour tourner dans un conteneur Docker.

### Prérequis

* **Docker** installé sur la machine.

### Démarrage

Pour construire et lancer le projet, ouvrez un terminal à la racine du projet et exécutez :

```bash
docker compose up --build
```

### Accès à l'application

Une fois le conteneur lancé, ouvrez votre navigateur à l'adresse suivante :
**http://localhost:3000**

### ⚠️ Note sur le déploiement

Nous n'avons pas été en mesure de valider le déploiement final sur le cluster de l'IUT. L'infrastructure cible est actuellement inaccessible depuis notre réseau (problème de connexion à l'API Server), ce qui empêche l'exécution des commandes `kubectl`.

Les fichiers de configuration sont fournis, mais n'ont pas pu être testés en conditions réelles en raison de l'erreur réseau suivante (Time Out / Packet Loss) :

```bash
super-magistro@kabruVI:~/Documents/IUT/Semestre5/virtualisation/TP2/labs-config$ source labs-config.sh 
super-magistro@kabruVI:~/Documents/IUT/Semestre5/virtualisation/TP2/labs-config$ kubectl cluster-info ns-rguill01.yaml 
E1119 23:11:58.255227   11212 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://193.48.38.59:6444/api?timeout=32s\": dial tcp 193.48.38.59:6444: i/o timeout"
^C
super-magistro@kabruVI:~/Documents/IUT/Semestre5/virtualisation/TP2/labs-config$ ping -c 4 193.48.38.59
PING 193.48.38.59 (193.48.38.59) 56(84) bytes of data.

--- 193.48.38.59 ping statistics ---
4 packets transmitted, 0 received, 100% packet loss, time 3057ms

super-magistro@kabruVI:~/Documents/IUT/Semestre5/virtualisation/TP2/labs-config$ 
```

*C'est pour cette raison que la démonstration se fait via Docker Local sur le port 3000.*
