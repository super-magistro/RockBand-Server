CI5 - TP02 - Qualité 
=========================


## Fin du TP01 

Finissez le TP01. Vous devez pouvoir pousser votre image dans votre projet harbor (ns-2025-votre_login), avant de faire les étapes suivantes. 

N'oubliez pas de COMMENTER le code que vous produisez. Que font chaque étape du pipeline ? A quoi servent les différentes instructions ? 


## Ajout d'un projet Sonar : 

Pour analyser, mesurer, visualiser la qualité de notre code et les problématiques qu'il soulève, un certain nombre d'outils existent.  
Votre IDE peut par exemple vous proposer des améliorations, (vous savez les petites lignes soulignées auxquelles, la pluspart du temps, on ne prête pas attention). Dans le même ordre d'idée, les outils de Lint (Eslint, Pylint, ...) proposent des fonctionnalités d'analyses de la qualité du code aux regards de normes qui sont configurables. Etant donné que nous travaillons souvent en équipe et que nous souhaitons pouvoir visualiser collectivement nos progrès en matière de qualité, nous allons utiliser un outil plus puissant : SonarQube.

SonarQube est un outil en ligne qui vous permet de visualiser différentes métriques sur la qualité de votre code. Connectez-vous à https://forge-sonar.iut-larochelle.fr/.

Une fois connecté, créez un nouveau projet, respectez le pattern de votre namespace : ns-2025-login-nom_de_votre_app. 

Sonar vous demande ensuite le système de CI que vous utilisez, choisissez évidemment GitlabCI et suivez les étapes indiquées par Sonar. 

Mettez à jour votre .gitlab-ci, vérifiez sa syntaxe et testez votre pipeline. 

## Analyse de Sonar : 

Etudiez le rapport produit par Sonar : 

- quelles sont les problématiques de sécurité découvertes ? 
- quelles sont les problématiques de développement découvertes ?

Corrigez les problèmes de développement dans le fichier app.js, relancez l'analyse sonar et observez la mise à jour dans l'interface. 


## Jobs parallèles

Vous avez sans doute noté qu'il serait intéressant de pouvoir faire tourner en parallèle certains de nos jobs. 

En considérant l'exemple suivant, faites les modifications nécessaires pour faire s'exécuter en parallèle les jobs `lint` et `test` : 

```yml
stages:
    - stage-1
    - stage-2

job-1:
    stage: stage-1
    script: 
      - echo "job-1 started"
      - echo "job-1 done"

job-2:
    stage: stage-1
    script: 
      - echo "job-2 started"
      - echo "job-2 done"
```

Vérifiez le bon fonctionnement du pipeline. 


## Préparation du prochain TP : 

Lors du prochain TP, nous déploierons nos applications dans le cluster k8s de l'IUT. A ce stade, vous devez disposer d'un flux de production : 

- qui build votre image
- qui pousse votre image dans le registry
- qui analyse la qualité de votre code (Lint + Test)
- qui permet de visualiser dans le temps la qualité de votre code (SonarQube)

Les jobs `lint` et `test` doivent s'exécuter en parallèle. 

> Adaptez votre pipeline en conséquence et réfléchissez à l'usage des `only` et `except` pour éviter de lancer des jobs inutiles en fonction de la branche. Pour rappel, vous aurez à développer en ProgMM5 avec ce repo. 

> Prétez attention au poids de vos images, voyagez léger ! 

> N'oubliez pas de supprimer les images obsolètes dans le registry, réfléchissez à une politique de rétention.

> Réfléchissez à des solutions pour automatiser la suppression des anciennes images, quelles pistes pouvez-vous envisager ?




