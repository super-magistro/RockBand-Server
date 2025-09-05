CI05 - TP03 - Déploiement 
=========================



## Opérations préalables 

### 1 - Dépôt Git

Avant de vous lancer dans ce TP, vous devez disposer de votre projet et de son pipeline dans le namespace suivant : 

> [https://forge.iut-larochelle.fr/labs-iut-info/etudiants](https://forge.iut-larochelle.fr/labs-iut-info/etudiants)

Vérifiez que votre pipeline fonctionne ! 

> Pour ne pas surcharger le runner et aller plus vite, faites en sorte de n'executer que les étapes strictement nécessaires au déploiement.

### 2 - Accès au cluster

Connectez vous au cluster via k9s ou kubectl, comme vous l'avez vu en Virt5, pour pouvoir superviser ce qu'il se passe. Si vous avez des difficultés, n'hésitez pas à demander de l'aide !

## Création du déploiement 

Pour déployer dans le cluster, il nous faudra mettre en place différents éléments, que nous allons configurer dans un dossier k8s à la racine de notre projet. 

Commençons par créer un `deployment`. Il nous faut procéder dans notre pipeline de la même manière que ce que vous avez fait manuellement en Virt5. 

Sur la base du fichier suivant, modifiez les éléments nécessaires (TODO). Attention : utilisez votre namespace. 

```yml
# deployment.yml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: TODO
  namespace: TODO
spec:
  replicas: 3
  selector:
    matchLabels:
      component: web
  template:
    metadata:
      labels:
        component: web
    spec:
      containers:
        - name: TODO
          image: TODO
          ports:
            - containerPort: TODO 
      imagePullSecrets:
        - name: gitlab-auth
``` 

Commentez chacun des principaux blocs de cette configuration. 

## Création du service

Maintenant que nous avons créé un déploiement, il faut s'assurer que nous exposons nos services à l'intérieur du cluster. Créez un service de type ClusterIP en vous inspirant du fichier suivant : 

```yml
apiVersion: v1
kind: Service
metadata:
  name: TODO
  namespace: TODO
  labels:
    component: web
spec:
  type: TODO
  selector:
    component: web
  ports:
    - port: TODO # réfléchissez et lisez la documentation quel est la source du trafic arrivant ici ? 
      targetPort: TODO # Ou doit-on rediriger le trafic ? 
```


## Création de l'ingress 

A ce stade, nos services sont exposés en interne, il nous maintenant les exposer depuis l'extérieur. Créons donc un ingress : 

```yml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: TODO
  namespace: TODO
spec:
  ingressClassName: TODO # De quel type de controller ingress avons-nous besoin ? 
  rules:
  - host: TODO.labs.iut-larochelle.fr
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: TODO
            port:
              number: 80
```

## Ajout de l'étape dans le pipeline 

Nos fichiers de déploiement sont prêts ! 

Il nous reste à nous occuper de notre pipeline. 

### Ajout des variables nécessaires 

Commençons par ajouter les variables dont nous aurons besoin : 

```yml
variables:  
  KUBE_CONTEXT: labs-iut-info/labsagent:labsagentiut # A quoi sert cette ligne ? 
  KUBECTL: "kubectl --insecure-skip-tls-verify" 
  K8S_NAMESPACE: ns-TODO 

.kube-context:
  before_script:
  - if [ -n "$KUBE_CONTEXT" ]; then kubectl config use-context "$KUBE_CONTEXT"; fi # Quel est le rôle de ce script ? 
```


### Ajout de l'étape de déploiement 

Ajoutons l'étape de déploiement, attention, il y a des TODOs à remplacer. 

```yml
deploy:
  stage: deploy
  extends: [.kube-context]
  tags : 
    - docker
  environment:
    name: production
    url: TODO
    image: 
    name: bitnami/kubectl:1.31.3 # Pourquoi cette image ?
    entrypoint: [""]
  script:
  	# Décrivez les actions de ce script 
    - if ! $KUBECTL get ns | grep $K8S_NAMESPACE ; then $KUBECTL create namespace $TODO ; fi
    - $KUBECTL delete --ignore-not-found=true secret gitlab-auth --namespace=$TODO
    - $KUBECTL create secret docker-registry gitlab-auth --docker-server=TODO --docker-username=TODO --docker-password=TODO --namespace=TODO
    - $KUBECTL delete --ignore-not-found=true -f k8s/ 
    - cat k8s/TODO | envsubst | $KUBECTL apply -f -
    - cat k8s/TODO | $KUBECTL apply -f -     
    - cat k8s/TODO | $KUBECTL apply -f -
  only:
    - main

```

Plusieurs cas possibles à ce stade, testez votre pipeline :
- si il fonctionne, vérifiez que vous pouvez accéder à votre application
- si le pipeline échoue, corrigez le en fonction de l'erreur remontée
- si le pipeline fonctionne, mais que l'application est inacessible, vérifiez l'état de vos ingress, service, déploiement et pods dans le cluster k8s



