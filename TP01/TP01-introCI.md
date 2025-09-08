CI5 - TP01 - Introduction CI 
==============================


## Objectifs de la séance 

- Revoir le fonctionnement de base de docker et docker-compose 
- Mettre en place un pipeline gitlab-ci simple (Lint, tests)
- Mettre en place une étape du pipeline qui construit et pousse une image dans un registry


## 0. Prise en main de l'application fournie

Le projet fourni dans le dossier rockband-server est une application nodejs/express fonctionnelle qui tourne sur le port 3000. 

> Etudiez la structure de l'application et relevez en particulier les différents fichiers de configuration, à quoi servent-ils ? 


## 1. Utilisation "manuelle" de docker


Dans un premier temps et pour se rafraîchir la mémoire, nous allons exécuter cette application en construisant manuellement une image docker et en la démarrant. Pour ce faire, nous avons besoin d'un fichier Dockerfile. 

> Construisez un Dockerfile qui permette de construire une image docker pour cette application, utilisez une image de NodeJS aussi légère que possible. 

> En utilisant la [documentation](https://docs.docker.com/engine/reference/commandline/docker/) de Docker, construisez une image ayant pour nom `but3/rockband-server-ci5`. 

> Vérifiez la bonne création de cette image et démarrez la. Vérifiez que vous pouvez y accéder via le navigateur. 

`sudo docker build -t ns/automatisation-1 .`, sudo docker build -t ns/name ./endroitOuLancerConteneur
`sudo docker run -p 3000:3000 ns/automatisation-1` lancer tels image en mapant OS:Conteneur le nom du conteneur viens toujours en dernier

## 2. Utilisation via docker-compose

Bien entendu, nous pouvons faire mieux qu'un build + exécution manuelle. 

> Construisez un fichier docker-compose.yml qui permette de construire et démarrer l'application (sur la base de votre Dockerfile).

> Vérifiez que vous pouvez exécuter dans le conteneur, via docker-compose les commandes `npm run lint` et `npm run test`. 


## 3. Construction d'un premier pipeline


> Créez un dépôt git sur la forge dans lequel vous pousserez votre application. Le dépot doit **absolument** être créé dans ce namespace : [https://forge.iut-larochelle.fr/labs-iut-info/etudiants](https://forge.iut-larochelle.fr/labs-iut-info/etudiants) Vous y trouverez votre groupe de TP. Votre depôt doit être nommé ns-2025-votre_login_universitaire (ns pour namespace, nous nous en resservirons).

Vous allez maintenant créer un premier pipeline dont l'objectif est d'exécuter à chaque commit et peu importe la branche les étapes : 

- lint 
- test 

> En vous aidant de l'exemple ci-dessous, créez un fichier .gitlab-ci.yml incluant ces deux étapes (vous pouvez tester étape par étape). Choissiez une image nodejs convenable (et aussi légère que possible), accessible sur le docker-hub. 

```
stages:
  - stage01

stage01:
  stage: stage01
  tags : 
    - docker # il existe d'autres tags (shell en particulier), pourquoi et comment choisir ? 
  image: choisissez:une-image 
  script:
    - executez-des-scripts
```

> Vérifiez le bon fonctionnement de votre pipeline sur la forge ?

> Où s'exécutent les jobs que vous voyez à l'écran ? Cherchez dans la forge et documentez-vous sur le vocabulaire que vous ne connaitriez pas. 

## 4. Construction de notre propre image

Maintenant que nos premières étapes fonctionnent, nous allons pouvoir penser à construire notre propre image, prête pour la production et la pousser dans notre `registry` d'image. 

> Ajoutez l'étape suivante et faites en sorte que l'image se construise dans votre pipeline : 

```yml 
build:
  stage: build
  tags : 
    - docker 
  script:
  	- a-completer

```

> Pour l'instant notre image n'est pas poussée vers un registry. Pour pouvoir atteindre cet objectif il nous faut régler un premier problème. Pour l'instant, le nom de notre image est identique à chaque build, à moins de le changer manuellement, ce qui est très fastidieux et source d'erreurs. 

> En étudiant la [documentation de GitlabCI](https://docs.gitlab.com/ee/ci/variables/), trouvez un moyen de faire correspondre le nom de l'image au commit qui a déclenché le job. 


## 5. Poussez l'image vers un registry 

Connectez-vous au [registry](https://forge-registry.iut-larochelle.fr/harbor/projects) de l'IUT et créez un projet privé. 

Vous nommerez ce projet selon le pattern suivant : ns-2025-votre_login_universitaire, (curieux ! encore le même nom ...). 

> **!!! Tout projet de TP (hors SAE) devra à l'avenir être dans ce namespace !!!**

> Commencez par tester **à la main** les commandes suivantes, avant de les ajouter, les variables d'environnement sont à remplacer par les informations en votre possession (login, password, etc.)

> Cherchez dans l'interface du registry comment obtenir des accès que vous pourriez utiliser dans votre pipeline. 

Ajoutez ces lignes à votre étape de build : 

```yml
  before_script:
    - docker login -u $HARBOR_USER -p $HARBOR_TOKEN $HARBOR_REGISTRY
    - docker info
```

> A quoi correspondent ces variables ? Trouvez comment indiquer à Gitlab leur valeur ? 
- `$HARBOR_TOKEN` : mot de passe ou token d'accès au registry
- `$HARBOR_REGISTRY` : URL du registry Harbor

Pour indiquer leur valeur à GitLab, il faut les définir comme **variables d'environnement** dans l'interface du projet GitLab :  
Menu du projet → Paramètres → CI/CD → Variables.  


Vous êtes presque prêt ...Il ne vous manque que la commande qui pousse votre image dans le registry : `docker push $HARBOR_REGISTRY/$CI_PROJET/$DOCKER_IMAGE_TAG` 

> Ajoutez-la à votre pipeline, faites attention aux variables, vérifiez bien leur disponibilité et adaptez si besoin.
Voici ce que représentent ces variables dans le contexte du pipeline CI/CD et du push d’image Docker vers un registry :

- \`$HARBOR_USER\`: identifiant (nom d’utilisateur) pour se connecter au registry Harbor.
- \`$HARBOR_TOKEN\`: mot de passe ou token d’accès associé à l’utilisateur pour le registry.
- \`$HARBOR_REGISTRY\`: URL du registry Harbor (ex: forge-registry.iut-larochelle.fr/harbor/projects).
- \`$CI_PROJET\`: nom du projet ou namespace dans le registry (souvent une variable personnalisée ou \`$CI_PROJECT_PATH\` dans GitLab).
- \`$DOCKER_IMAGE_TAG\`: tag de l’image Docker, souvent basé sur le commit ou une variable d’environnement GitLab (\`$CI_COMMIT_SHA\`).

Elles servent à automatiser l’authentification et le nommage des images lors du push dans le registry.
> Testez votre pipeline, observez le rendu dans le registry. 

**N'oubliez pas de mettre en place des règles pour supprimer vos images régulièrement dans le registry afin d'éviter qu'elles ne s'accumulent et n'occupent l'espace disponible inutilement !** 



v





