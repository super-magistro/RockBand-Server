# Projet Virtualisation (RockBand Server)

**Membres du binôme :**

* Romain Guillon
* Wilson Maillard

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