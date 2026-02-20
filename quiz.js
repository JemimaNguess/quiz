const canvas=document.getElementById('matrix'),ctx=canvas.getContext('2d');
function rsz(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;}
rsz();window.addEventListener('resize',rsz);
const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&<>{}[]|/\\01';
const FS=14;let cols,drops;
function initM(){cols=Math.floor(canvas.width/FS);drops=Array(cols).fill(1);}
initM();window.addEventListener('resize',initM);
setInterval(()=>{
  ctx.fillStyle='rgba(0,0,0,0.05)';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#00ff41';ctx.font=FS+'px Share Tech Mono';
  drops.forEach((y,i)=>{ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*FS,y*FS);if(y*FS>canvas.height&&Math.random()>.975)drops[i]=0;drops[i]++;});
},60);


const TIME_PER_Q = 15;
const TOTAL_SECS = 30 * 60;

const questions = [
  {cat:"Microservices",q:"Qu'est-ce qu'un microservice ?",opts:["Un composant monolithique","Un service indépendant déployable séparément","Un seul fichier JavaScript","Une base de données distribuée"],ans:1,exp:"Un microservice est un service autonome, déployable indépendamment, qui gère une fonctionnalité métier spécifique. Il peut être développé, déployé et scalé séparément des autres services."},
  {cat:"Microservices",q:"Quel protocole est le plus utilisé pour la communication entre microservices via API REST ?",opts:["FTP","SMTP","HTTP/HTTPS","SSH"],ans:2,exp:"HTTP/HTTPS est le protocole standard pour les API REST. Il utilise les verbes (GET, POST, PUT, DELETE) et les codes de statut pour la communication entre services."},
  {cat:"Microservices",q:"Dans une architecture microservices, quel composant gère le routage des requêtes ?",opts:["Base de données","API Gateway","Message broker","Load balancer DNS"],ans:1,exp:"L'API Gateway est le point d'entrée unique qui route les requêtes vers les microservices appropriés. Il gère aussi l'authentification, le rate limiting et le logging."},
  {cat:"Microservices",q:"Quel format de données est le plus utilisé dans les API REST ?",opts:["XML","CSV","JSON","YAML"],ans:2,exp:"JSON (JavaScript Object Notation) est le format dominant dans les API REST car il est léger, lisible par les humains, et nativement supporté par JavaScript et la plupart des langages."},
  {cat:"Microservices",q:"Quel code HTTP indique que la ressource a été créée avec succès ?",opts:["200","201","204","301"],ans:1,exp:"201 Created indique que la ressource a été créée avec succès. 200 OK est pour une requête réussie sans création, 204 No Content pour une réussite sans corps de réponse."},
  {cat:"Microservices",q:"Qu'est-ce que le pattern 'Circuit Breaker' dans les microservices ?",opts:["Un mécanisme pour éviter les appels en cascade en cas de panne","Un protocole de chiffrement","Une méthode de déploiement","Un type de base de données"],ans:0,exp:"Le Circuit Breaker évite les pannes en cascade en coupant les appels vers un service défaillant. États : CLOSED (normal), OPEN (bloque les appels), HALF-OPEN (teste la reprise). Implémenté avec Hystrix ou Resilience4j."},
  {cat:"Microservices",q:"Quelle méthode HTTP est idempotente et utilisée pour mettre à jour une ressource complète ?",opts:["POST","PATCH","PUT","DELETE"],ans:2,exp:"PUT est idempotente (même résultat si répétée) et remplace la ressource complète. PATCH fait une mise à jour partielle. POST n'est pas idempotente (crée une nouvelle ressource à chaque appel)."},
  {cat:"Microservices",q:"Qu'est-ce que l'architecture SOA ?",opts:["Service Oriented Architecture","System Object Array","Secure Open API","Software Output Analysis"],ans:0,exp:"SOA (Service Oriented Architecture) est une approche architecturale où les fonctionnalités sont exposées comme des services réutilisables qui communiquent via des protocoles standards. Les microservices en sont une évolution plus granulaire."},
  {cat:"Microservices",q:"Dans REST, qu'est-ce qu'une ressource ?",opts:["Un fichier HTML","Toute entité identifiable par une URI","Un serveur physique","Une méthode HTTP"],ans:1,exp:"Dans REST, une ressource est toute entité identifiable par une URI (Uniform Resource Identifier). Ex : /users/123 identifie l'utilisateur 123. Les ressources peuvent être des objets, des collections, des services."},
  {cat:"Microservices",q:"Quel outil permet de documenter automatiquement une API REST ?",opts:["Git","Swagger / OpenAPI","Jenkins","Nginx"],ans:1,exp:"Swagger/OpenAPI est le standard de documentation des API REST. Il génère une interface interactive pour tester les endpoints, décrit les paramètres, les modèles et les codes de réponse."},
  {cat:"Microservices",q:"Quelle est la différence principale entre REST et SOAP ?",opts:["REST est plus ancien","SOAP utilise JSON, REST utilise XML","REST est sans état, SOAP est avec état","SOAP utilise XML et des standards formels, REST est plus léger"],ans:3,exp:"SOAP (Simple Object Access Protocol) utilise XML et des standards formels (WSDL, WS-Security). REST est plus léger, utilise généralement JSON, sans état (stateless). REST est aujourd'hui dominant pour les APIs web."},
  {cat:"Microservices",q:"Quel code HTTP signifie 'Non autorisé' (token manquant ou invalide) ?",opts:["403","401","404","500"],ans:1,exp:"401 Unauthorized : l'authentification est requise mais manquante ou invalide. 403 Forbidden : authentifié mais pas autorisé pour cette ressource. 404 Not Found : ressource inexistante. 500 Internal Server Error : erreur serveur."},
  {cat:"Microservices",q:"Dans une architecture microservices, comment les services communiquent-ils de façon asynchrone ?",opts:["Via HTTP direct","Via une file de messages (Message Queue)","Via SSH","Via FTP"],ans:1,exp:"La communication asynchrone via Message Queue (Kafka, RabbitMQ) découple les services : le producteur envoie un message sans attendre la réponse du consommateur. Améliore la résilience et la scalabilité."},
  {cat:"Microservices",q:"Qu'est-ce que le principe 'Separation of Concerns' ?",opts:["Un algorithme de tri","Chaque module gère une responsabilité distincte","Une méthode de chiffrement","Un protocole réseau"],ans:1,exp:"La Separation of Concerns (SoC) est un principe de conception : chaque module, classe ou service gère une responsabilité distincte. Améliore la maintenabilité, la réutilisabilité et la testabilité du code."},
  {cat:"Microservices",q:"RabbitMQ est un exemple de :",opts:["Base de données relationnelle","Message broker","Serveur web","Conteneur Docker"],ans:1,exp:"RabbitMQ est un message broker open-source qui implémente le protocole AMQP. Il gère les queues de messages entre producteurs et consommateurs, avec support des patterns : work queues, pub/sub, routing, topics."},
  {cat:"Microservices",q:"Que signifie 'scalabilité horizontale' ?",opts:["Augmenter la RAM d'un serveur","Ajouter des instances supplémentaires de services","Augmenter la vitesse du processeur","Chiffrer les données"],ans:1,exp:"La scalabilité horizontale (scale out) = ajouter des instances supplémentaires du service. Opposé : scalabilité verticale (scale up) = augmenter les ressources d'un serveur existant. L'horizontale est préférée en microservices."},
  {cat:"Microservices",q:"Quelle méthode HTTP est utilisée pour lire/récupérer une ressource ?",opts:["POST","PUT","GET","DELETE"],ans:2,exp:"GET est la méthode HTTP pour récupérer une ressource sans la modifier. Elle est idempotente, cacheable, et ne doit pas avoir d'effet de bord. Les paramètres sont passés dans l'URL (query string)."},
  {cat:"Microservices",q:"Qu'est-ce que le 'Service Discovery' dans les microservices ?",opts:["Un mécanisme pour trouver dynamiquement les services disponibles","Un type de base de données","Un protocole de sécurité","Une méthode de test"],ans:0,exp:"Le Service Discovery permet aux services de s'enregistrer et de se trouver dynamiquement sans configuration IP statique. Outils : Consul, Eureka, Kubernetes DNS. Essentiel quand les IPs changent avec les conteneurs."},
  {cat:"Microservices",q:"Dans REST, que représente le code 404 ?",opts:["Requête réussie","Ressource non trouvée","Erreur serveur interne","Accès interdit"],ans:1,exp:"404 Not Found indique que la ressource demandée n'existe pas sur le serveur. C'est l'une des erreurs les plus courantes. À distinguer du 403 (ressource existe mais accès interdit) et du 410 (ressource supprimée définitivement)."},
  {cat:"Microservices",q:"Qu'est-ce que GraphQL par rapport à REST ?",opts:["GraphQL est plus ancien que REST","GraphQL permet au client de demander exactement les données dont il a besoin","GraphQL n'utilise pas HTTP","GraphQL est moins flexible que REST"],ans:1,exp:"GraphQL (Facebook/Meta) permet au client de spécifier exactement les champs voulus, évitant l'over-fetching (trop de données) et l'under-fetching (requêtes multiples nécessaires). Une seule URL, schéma typé fort."},
  {cat:"Microservices",q:"Que fait un Load Balancer ?",opts:["Crypte les données","Distribue le trafic entre plusieurs serveurs","Stocke les logs","Gère les bases de données"],ans:1,exp:"Le Load Balancer distribue le trafic entrant sur plusieurs serveurs pour optimiser les performances et la disponibilité. Algorithmes : Round Robin, Least Connections, IP Hash. Exemples : Nginx, HAProxy, AWS ALB."},
  {cat:"Microservices",q:"Qu'est-ce que la 'loose coupling' (couplage faible) dans les microservices ?",opts:["Les services sont fortement dépendants les uns des autres","Les services peuvent évoluer indépendamment avec peu de dépendances","Les services partagent la même base de données","Les services utilisent le même langage de programmation"],ans:1,exp:"Le couplage faible (loose coupling) signifie que les services ont peu de dépendances entre eux. Ils peuvent évoluer, être déployés ou remplacés indépendamment. C'est un principe fondamental des microservices."},
  {cat:"Microservices",q:"CORS signifie :",opts:["Cross-Origin Resource Sharing","Central Object Routing System","Common Open REST Service","Cached Output Response Schema"],ans:0,exp:"CORS (Cross-Origin Resource Sharing) est un mécanisme de sécurité du navigateur qui contrôle les requêtes HTTP cross-origin. Les serveurs doivent inclure les en-têtes Access-Control-Allow-Origin pour autoriser les clients d'autres domaines."},
  {cat:"Microservices",q:"Quel pattern utilise un événement pour notifier les autres services d'un changement ?",opts:["Saga pattern","Event-driven architecture","Monolithic pattern","Database-per-service pattern"],ans:1,exp:"L'Event-Driven Architecture (EDA) : les services communiquent via des événements. Un service publie un événement quand son état change, les autres services abonnés réagissent. Découplage maximal, scalabilité élevée."},
  {cat:"Microservices",q:"Quel est le rôle principal d'un API Gateway ?",opts:["Stocker les données","Point d'entrée unique pour tous les clients, gérant auth, routing, rate limiting","Compiler le code","Gérer les DNS"],ans:1,exp:"L'API Gateway est le point d'entrée unique qui centralise : routage, authentification/autorisation, rate limiting, logging, transformation de requêtes, SSL termination. Exemples : Kong, AWS API Gateway, Nginx, Traefik."},

  {cat:"IA / ML",q:"Qu'est-ce que le Machine Learning ?",opts:["Programmer des règles manuellement","Apprendre des patterns à partir de données sans programmation explicite","Créer des interfaces graphiques","Gérer des réseaux informatiques"],ans:1,exp:"Le Machine Learning permet aux systèmes d'apprendre automatiquement à partir de données sans être explicitement programmés pour chaque tâche. Il inclut l'apprentissage supervisé, non supervisé et par renforcement."},
  {cat:"IA / ML",q:"Quel type d'apprentissage utilise des données labellisées ?",opts:["Non supervisé","Par renforcement","Supervisé","Semi-automatique"],ans:2,exp:"L'apprentissage supervisé utilise des paires (entrée, sortie attendue). Le modèle apprend à prédire la sortie correcte. Exemples : classification d'emails (spam/non-spam), prédiction de prix immobiliers."},
  {cat:"IA / ML",q:"Qu'est-ce que l'overfitting (surapprentissage) ?",opts:["Le modèle est trop simple","Le modèle performe bien sur données d'entraînement mais mal sur nouvelles données","Le modèle n'apprend pas du tout","Le modèle est trop rapide"],ans:1,exp:"L'overfitting : le modèle mémorise les données d'entraînement (y compris le bruit) mais généralise mal. Solutions : régularisation L1/L2, Dropout, early stopping, data augmentation, plus de données d'entraînement."},
  {cat:"IA / ML",q:"Qu'est-ce qu'un réseau de neurones artificiels ?",opts:["Un réseau WiFi","Un modèle inspiré du cerveau humain avec des neurones interconnectés","Un protocole réseau","Un type de base de données"],ans:1,exp:"Un réseau de neurones artificiels est inspiré du cerveau humain : des neurones (nœuds) organisés en couches (entrée, cachées, sortie) et connectés par des poids ajustables. Apprentissage par rétropropagation."},
  {cat:"IA / ML",q:"Quelle métrique mesure la proportion de prédictions correctes ?",opts:["Précision (Accuracy)","Recall","F1-Score","Loss"],ans:0,exp:"L'Accuracy (précision globale) = (TP + TN) / Total. Simple mais trompeuse sur les datasets déséquilibrés. Dans ce cas, préférer Precision, Recall, F1-Score ou AUC-ROC."},
  {cat:"IA / ML",q:"Qu'est-ce que le Deep Learning ?",opts:["Machine Learning avec des réseaux de neurones à plusieurs couches","L'apprentissage sans données","Un algorithme de tri","Un protocole de communication"],ans:0,exp:"Le Deep Learning utilise des réseaux de neurones profonds (nombreuses couches cachées) pour apprendre des représentations hiérarchiques. Très efficace pour les images (CNN), le texte (Transformer) et la parole (RNN/LSTM)."},
  {cat:"IA / ML",q:"Dans le clustering k-means, que représente 'k' ?",opts:["Le nombre d'itérations","La taille des données","Le nombre de clusters","Le taux d'apprentissage"],ans:2,exp:"Dans K-means, K est le nombre de clusters à créer. L'algorithme assigne chaque point au centroïde le plus proche et recalcule les centroïdes itérativement. K est défini à l'avance (méthode du coude pour le choisir)."},
  {cat:"IA / ML",q:"Qu'est-ce que NLP ?",opts:["Network Layer Protocol","Natural Language Processing","Neural Learning Program","Normalized Linear Process"],ans:1,exp:"NLP (Natural Language Processing) = traitement automatique du langage naturel. Permet aux machines de comprendre, interpréter et générer du texte. Applications : chatbots, traduction, analyse de sentiment, LLMs."},
  {cat:"IA / ML",q:"Une forêt aléatoire (Random Forest) est :",opts:["Un seul arbre de décision complexe","Un ensemble de plusieurs arbres de décision","Un réseau de neurones","Un algorithme de clustering"],ans:1,exp:"Random Forest est un algorithme d'ensemble : il combine plusieurs arbres de décision entraînés sur des sous-ensembles aléatoires des données. Le vote majoritaire donne la prédiction finale. Robuste à l'overfitting."},
  {cat:"IA / ML",q:"Quel framework Python est populaire pour le Machine Learning ?",opts:["Django","Flask","TensorFlow / Scikit-learn","React"],ans:2,exp:"TensorFlow (Google) et Scikit-learn sont incontournables. Scikit-learn pour les algorithmes classiques (SVM, Random Forest, régression). TensorFlow et PyTorch pour le Deep Learning. Keras comme API haut niveau."},
  {cat:"IA / ML",q:"Qu'est-ce que la 'fonction de perte' (loss function) ?",opts:["La vitesse du modèle","Une mesure de l'erreur entre prédiction et valeur réelle","Le nombre de neurones","La taille du dataset"],ans:1,exp:"La loss function mesure l'écart entre les prédictions du modèle et les vraies valeurs. Elle guide l'optimisation. Exemples : MSE (régression), Cross-Entropy (classification). L'objectif est de la minimiser."},
  {cat:"IA / ML",q:"Qu'est-ce que le Transfer Learning ?",opts:["Transférer des données entre serveurs","Réutiliser un modèle pré-entraîné pour une nouvelle tâche","Copier un modèle dans le cloud","Changer le langage de programmation"],ans:1,exp:"Le Transfer Learning réutilise les connaissances d'un modèle pré-entraîné (ex: ImageNet) pour une nouvelle tâche avec moins de données. On gèle les premières couches et ré-entraîne les dernières. Économique en ressources."},
  {cat:"IA / ML",q:"Quel algorithme est utilisé pour la classification d'emails en spam / non-spam ?",opts:["K-means","Naïve Bayes / Régression logistique","K-NN uniquement","Algorithme de Dijkstra"],ans:1,exp:"Naïve Bayes et la Régression Logistique sont classiquement utilisés pour le filtrage spam. Naïve Bayes est rapide et efficace sur le texte. Les modèles modernes utilisent aussi des SVM et des réseaux de neurones."},
  {cat:"IA / ML",q:"Qu'est-ce qu'un hyperparamètre ?",opts:["Un paramètre appris pendant l'entraînement","Un paramètre défini avant l'entraînement","Un type de neurone","Un protocole réseau"],ans:1,exp:"Les hyperparamètres sont définis avant l'entraînement et contrôlent le processus d'apprentissage : learning rate, batch size, nombre de couches, dropout rate... Les paramètres (poids, biais) sont eux appris automatiquement."},
  {cat:"IA / ML",q:"La régression linéaire prédit :",opts:["Des catégories","Des valeurs continues","Des images","Des textes"],ans:1,exp:"La régression linéaire prédit des valeurs continues (y = w₁x₁ + w₂x₂ + ... + b). Pour prédire des catégories, on utilise la régression logistique (classification binaire) ou la régression softmax (multi-classes)."},
  {cat:"IA / ML",q:"Qu'est-ce que le 'batch size' dans l'entraînement d'un réseau de neurones ?",opts:["La taille du modèle","Le nombre d'exemples traités avant une mise à jour des poids","Le nombre de couches","La durée d'entraînement"],ans:1,exp:"Le batch size est le nombre d'exemples traités en une passe avant de mettre à jour les poids du réseau. Petit batch (SGD) : convergence bruyante mais régularisante. Grand batch : convergence stable mais plus de mémoire requise."},
  {cat:"IA / ML",q:"CNN (Convolutional Neural Network) est principalement utilisé pour :",opts:["La traduction de texte","La classification d'images","Les séries temporelles uniquement","Le clustering"],ans:1,exp:"Les CNN sont architecturés pour traiter les données de type grille (images). Leurs couches de convolution détectent des features hiérarchiques (bords, textures, formes). Très utilisés en vision par ordinateur."},
  {cat:"IA / ML",q:"Que fait la normalisation des données ?",opts:["Supprime les données inutiles","Met les données à une échelle commune","Crée de nouvelles données","Classe les données alphabétiquement"],ans:1,exp:"La normalisation met les features à une échelle commune (ex: [0,1] avec MinMax, ou µ=0/σ=1 avec Z-score). Essentielle pour les algorithmes sensibles à l'échelle : SVM, KNN, réseaux de neurones."},
  {cat:"IA / ML",q:"Qu'est-ce que l'apprentissage par renforcement ?",opts:["Apprendre avec des données labellisées","Apprendre par essais, erreurs et récompenses","Copier un modèle existant","Apprendre sans données"],ans:1,exp:"En Reinforcement Learning, un agent interagit avec un environnement par essais/erreurs pour maximiser une récompense cumulative. Utilisé pour les jeux (AlphaGo), la robotique, les voitures autonomes. Algos : Q-Learning, PPO."},
  {cat:"IA / ML",q:"Quelle est la fonction d'activation la plus utilisée dans les couches cachées des réseaux modernes ?",opts:["Sigmoid","Tanh","ReLU","Softmax"],ans:2,exp:"ReLU (Rectified Linear Unit) : f(x) = max(0, x). Résout le problème du vanishing gradient, simple à calculer, efficace. Softmax est pour la couche de sortie (classification multi-classes). Sigmoid pour la sortie binaire."},
  {cat:"IA / ML",q:"Que signifie 'epoch' dans l'entraînement ML ?",opts:["Un type de réseau","Un passage complet sur toutes les données d'entraînement","Un hyperparamètre de clustering","La durée en secondes d'entraînement"],ans:1,exp:"Une epoch = un passage complet sur l'ensemble des données d'entraînement. Trop peu d'epochs : underfitting. Trop d'epochs : overfitting (sauf avec early stopping). Typiquement 10 à 100+ epochs selon la tâche."},
  {cat:"IA / ML",q:"Qu'est-ce que la validation croisée (cross-validation) ?",opts:["Valider avec un seul ensemble de test","Technique d'évaluation qui partitionne les données en plusieurs folds","Comparer deux modèles différents","Normaliser les données"],ans:1,exp:"La K-fold cross-validation divise les données en K parties. Le modèle est entraîné K fois, chaque fold servant une fois de set de test. La performance finale = moyenne des K évaluations. Réduit le biais d'estimation."},
  {cat:"IA / ML",q:"LLM signifie :",opts:["Low Level Machine","Large Language Model","Linear Learning Method","Layered Logic Module"],ans:1,exp:"LLM = Large Language Model. Ces modèles (GPT-4, Claude, Gemini, LLaMA) sont entraînés sur d'énormes corpus de texte via une architecture Transformer. Ils génèrent du texte cohérent en prédisant le prochain token."},
  {cat:"IA / ML",q:"Qu'est-ce que la matrice de confusion ?",opts:["Un tableau d'erreurs réseau","Un tableau qui montre vrais/faux positifs et négatifs d'un classifieur","Un algorithme de tri","Un outil de clustering"],ans:1,exp:"La matrice de confusion montre : Vrais Positifs (TP), Vrais Négatifs (TN), Faux Positifs (FP), Faux Négatifs (FN). Elle permet de calculer Précision, Rappel, F1-Score et d'identifier les types d'erreurs."},
  {cat:"IA / ML",q:"Quel problème représente le 'cold start' dans un système de recommandation ?",opts:["Le serveur démarre lentement","Difficulté à recommander pour de nouveaux utilisateurs sans historique","Le modèle est trop lourd","La base de données est vide"],ans:1,exp:"Le cold start est un problème classique des systèmes de recommandation : sans historique d'interactions (nouvel utilisateur ou nouveau produit), le modèle ne peut pas faire de recommandations pertinentes basées sur la collaboration."},

  {cat:"Réseaux / IoT",q:"Qu'est-ce que l'IoT (Internet of Things) ?",opts:["Un réseau social","L'interconnexion d'objets physiques à internet","Un protocole réseau","Un type de serveur"],ans:1,exp:"L'IoT (Internet des Objets) connecte des objets physiques (capteurs, appareils) à internet pour collecter et échanger des données. Applications : maison intelligente, industrie 4.0, santé connectée, villes intelligentes."},
  {cat:"Réseaux / IoT",q:"Quel protocole est très utilisé pour la communication dans l'IoT grâce à sa légèreté ?",opts:["HTTP","FTP","MQTT","SMTP"],ans:2,exp:"MQTT (Message Queuing Telemetry Transport) est un protocole de messagerie publish/subscribe ultra-léger, idéal pour l'IoT. Conçu pour les connexions faible bande passante et appareils à ressources limitées."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce qu'une adresse IP ?",opts:["Un identifiant unique d'un appareil sur un réseau","Un protocole de chiffrement","Un type de câble réseau","Un navigateur web"],ans:0,exp:"Une adresse IP (Internet Protocol) est un identifiant numérique unique attribué à chaque appareil sur un réseau. IPv4 : 32 bits (ex: 192.168.1.1). IPv6 : 128 bits pour répondre à l'épuisement des adresses IPv4."},
  {cat:"Réseaux / IoT",q:"Quelle couche du modèle OSI gère le routage des paquets ?",opts:["Couche liaison de données","Couche réseau (Network Layer)","Couche transport","Couche application"],ans:1,exp:"La couche 3 (Réseau) du modèle OSI gère le routage des paquets entre réseaux différents. C'est là que fonctionnent les routeurs et le protocole IP. La couche 4 (Transport) gère TCP/UDP."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce qu'un protocole publish/subscribe ?",opts:["Un émetteur envoie directement à un récepteur","Les messages sont publiés sur un topic et reçus par tous les abonnés","Un protocole de chiffrement","Un type de base de données"],ans:1,exp:"Le pattern publish/subscribe découple les émetteurs des récepteurs via un broker. Les producteurs publient sur des topics, les consommateurs s'y abonnent. MQTT et Kafka utilisent ce pattern. Scalable et flexible."},
  {cat:"Réseaux / IoT",q:"Quelle est la différence entre TCP et UDP ?",opts:["TCP est plus rapide mais moins fiable","UDP garantit la livraison, TCP non","TCP garantit la livraison avec accusé de réception, UDP est plus rapide sans garantie","Ils sont identiques"],ans:2,exp:"TCP : connexion établie, accusé de réception, retraitement des paquets perdus → fiable, plus lent. UDP : sans connexion, sans garantie → plus rapide. TCP pour HTTP/FTP, UDP pour streaming vidéo/jeux/DNS."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce qu'un Edge Device dans l'IoT ?",opts:["Un serveur central","Un appareil qui traite les données localement près de la source","Un type de réseau WiFi","Une base de données cloud"],ans:1,exp:"Un Edge Device traite les données au plus près de leur source (Edge Computing) plutôt que d'envoyer tout au cloud. Avantages : latence réduite, bande passante économisée, fonctionnement hors ligne. Ex: Raspberry Pi, NVIDIA Jetson."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce que le protocole CoAP ?",opts:["Un protocole web léger pour appareils contraints (IoT)","Un protocole de messagerie email","Un protocole de chiffrement","Un protocole de transfert de fichiers"],ans:0,exp:"CoAP (Constrained Application Protocol) est un protocole web léger basé sur UDP, conçu pour les appareils IoT à ressources limitées. Il reprend les concepts REST (méthodes GET/POST/PUT/DELETE) mais en version allégée."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce qu'un réseau LPWAN ?",opts:["Low Power Wide Area Network — réseau basse consommation longue portée pour IoT","Local Private WiFi Network","Light Protocol Wide Area Node","Linux Power Wireless Access Network"],ans:0,exp:"LPWAN (Low Power Wide Area Network) est une famille de technologies réseau pour IoT : longue portée (10-50 km), très basse consommation, faible débit. Technologies : LoRaWAN, Sigfox, NB-IoT. Idéal pour capteurs autonomes."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce que le DNS ?",opts:["Un protocole de chiffrement","Domain Name System — traduit les noms de domaine en adresses IP","Un type de serveur web","Un protocole de transfert de fichiers"],ans:1,exp:"Le DNS (Domain Name System) est le 'annuaire d'internet' : il traduit les noms de domaine (www.google.com) en adresses IP (142.250.185.46). Sans DNS, il faudrait mémoriser les adresses IP de chaque site."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce que le VPN ?",opts:["Video Processing Network","Virtual Private Network — crée un tunnel chiffré sur un réseau public","Very Personal Node","Virtual Protocol Network"],ans:1,exp:"Un VPN (Virtual Private Network) crée un tunnel chiffré entre le client et le serveur VPN sur un réseau public (internet). Utilisé pour sécuriser les communications, contourner les restrictions géographiques, accéder aux réseaux d'entreprise."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce que le protocole Zigbee ?",opts:["Un protocole réseau haut débit","Un protocole sans fil basse consommation pour maison intelligente","Un type de WiFi","Un protocole de paiement"],ans:1,exp:"Zigbee est un protocole sans fil basse consommation basé sur IEEE 802.15.4, conçu pour la domotique et l'IoT. Il fonctionne en mesh (maillage), courte portée (10-100m), très faible consommation. Concurrent : Z-Wave."},
  {cat:"Réseaux / IoT",q:"Quelle technologie permet la communication sans contact à courte portée (<20cm) ?",opts:["Bluetooth","WiFi","NFC","LoRa"],ans:2,exp:"NFC (Near Field Communication) permet la communication sans contact à très courte portée (<20cm). Utilisé pour le paiement sans contact (carte bancaire, smartphone), badges d'accès, partage de données rapide entre appareils."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce qu'un gateway IoT ?",opts:["Un appareil qui connecte les objets IoT au cloud/internet","Un type de capteur","Un protocole réseau","Un serveur de base de données"],ans:0,exp:"Un IoT Gateway est un appareil intermédiaire qui connecte les objets IoT (souvent avec protocoles propriétaires : Zigbee, Z-Wave, BLE) au cloud/internet (via MQTT, HTTP). Il peut aussi faire du pre-processing des données."},
  {cat:"Réseaux / IoT",q:"Dans les réseaux, qu'est-ce que le NAT ?",opts:["Network Address Translation — traduit les adresses privées en publiques","Node Authentication Token","Network Analysis Tool","Null Address Type"],ans:0,exp:"NAT (Network Address Translation) traduit les adresses IP privées du réseau local en adresse IP publique pour communiquer sur internet. Permet à plusieurs appareils de partager une seule IP publique. Implémenté dans les routeurs."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce que le Bluetooth Low Energy (BLE) ?",opts:["Une version Bluetooth haute consommation","Bluetooth optimisé pour basse consommation, idéal pour IoT","Un protocole WiFi","Un type de capteur"],ans:1,exp:"BLE (Bluetooth Low Energy / Bluetooth 4.0+) est optimisé pour les appareils à batterie : montres connectées, capteurs, balises iBeacon. Consomme 10x moins que le Bluetooth classique tout en maintenant une portée similaire."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce qu'un Smart System ?",opts:["Un système informatique basique","Un système intégrant capteurs, connectivité et traitement automatique de données","Un serveur puissant","Un réseau social"],ans:1,exp:"Un Smart System intègre des capteurs (collecte de données), une connectivité (IoT), du traitement automatique (IA/ML) et des actionneurs pour réagir de façon autonome. Ex : maison intelligente, usine 4.0, ville intelligente."},
  {cat:"Réseaux / IoT",q:"QoS dans les réseaux signifie :",opts:["Quality of Service — gestion de priorité des flux réseau","Quantity of Servers","Query of Systems","Queue of Signals"],ans:0,exp:"QoS (Quality of Service) est l'ensemble des mécanismes pour gérer les priorités des flux réseau. Garantit la bande passante, limite la latence pour les applications critiques (voix, vidéo). Configurable sur les routeurs/switches."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce qu'une attaque DDoS ?",opts:["Un virus informatique","Une attaque par déni de service distribué visant à saturer un serveur","Un bug logiciel","Une fuite de données"],ans:1,exp:"DDoS (Distributed Denial of Service) : des milliers de machines compromises (botnet) inondent un serveur de requêtes pour le rendre indisponible. Contre-mesures : CDN, rate limiting, filtrage IP, services anti-DDoS (Cloudflare, AWS Shield)."},
  {cat:"Réseaux / IoT",q:"IPv6 a été créé principalement pour :",opts:["Augmenter la sécurité WiFi","Résoudre l'épuisement des adresses IPv4 en élargissant l'espace d'adressage","Améliorer la vitesse TCP","Remplacer DNS"],ans:1,exp:"IPv4 offre ~4,3 milliards d'adresses (épuisées en 2011). IPv6 offre 340 undécillions d'adresses (128 bits vs 32). Il améliore aussi le routage, la sécurité (IPSec natif) et supprime le besoin du NAT."},
  {cat:"Réseaux / IoT",q:"Un capteur de température envoie des données toutes les 5 secondes. C'est un exemple de :",opts:["Polling actif par serveur","Données en temps réel générées par un dispositif IoT","Batch processing","REST API call"],ans:1,exp:"Des données générées périodiquement par un capteur IoT constituent du streaming de données en temps réel. Ce modèle push (le capteur envoie) est typique de l'IoT avec MQTT. Le batch processing traite des volumes de données en différé."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce que le protocole AMQP ?",opts:["Advanced Message Queuing Protocol — pour messagerie fiable entre systèmes","Automatic Machine Query Protocol","Applied Model Queue Processor","Advanced Map Query Protocol"],ans:0,exp:"AMQP (Advanced Message Queuing Protocol) est un protocole ouvert pour la messagerie asynchrone fiable entre systèmes. Garanties de livraison, transactions, routage flexible. Implémenté par RabbitMQ. Utilisé en entreprise."},
  {cat:"Réseaux / IoT",q:"Qu'est-ce qu'un Broker MQTT ?",opts:["Un client IoT","Un serveur intermédiaire qui gère la distribution des messages MQTT","Une base de données IoT","Un type de capteur"],ans:1,exp:"Le Broker MQTT est le serveur central qui reçoit les messages des publishers et les distribue aux subscribers abonnés aux topics correspondants. Exemples : Mosquitto (open-source), HiveMQ, AWS IoT Core."},
  {cat:"Réseaux / IoT",q:"Le protocole HTTPS sécurise les communications grâce à :",opts:["Compression des données","Chiffrement via TLS/SSL","Authentification par IP","Filtrage par DNS"],ans:1,exp:"HTTPS = HTTP + TLS (Transport Layer Security, anciennement SSL). Il chiffre les communications pour assurer la confidentialité, l'intégrité des données et authentifie le serveur via un certificat signé par une autorité de certification."},

  {cat:"Cloud / DevOps",q:"Qu'est-ce que Docker ?",opts:["Un serveur web","Un outil de conteneurisation qui empaquète une application avec ses dépendances","Un langage de programmation","Un protocole réseau"],ans:1,exp:"Docker permet de créer des conteneurs : environnements isolés, portables et légers contenant l'application et toutes ses dépendances. 'Write once, run anywhere' : même comportement en dev, test, production."},
  {cat:"Cloud / DevOps",q:"Quelle est la différence entre un conteneur Docker et une machine virtuelle ?",opts:["Aucune différence","Un conteneur partage le noyau OS et est plus léger qu'une VM","Une VM est plus légère qu'un conteneur","Les conteneurs nécessitent plus de ressources"],ans:1,exp:"Conteneur : partage le noyau OS de l'hôte, démarrage en secondes, très léger (MB). VM : émule tout un OS, démarrage en minutes, plus lourde (GB). Les conteneurs sont plus efficaces mais moins isolés que les VMs."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que Kubernetes ?",opts:["Un langage de programmation","Un outil d'orchestration de conteneurs","Une base de données","Un protocole réseau"],ans:1,exp:"Kubernetes (K8s) est l'orchestrateur de conteneurs de référence : scheduling sur les nœuds, load balancing, auto-healing, rolling updates, scaling automatique. Développé par Google, maintenant géré par la CNCF."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que l'Edge Computing ?",opts:["Traiter les données uniquement dans le cloud central","Traiter les données au plus près de leur source (périphérie du réseau)","Une méthode de chiffrement","Un type de serveur web"],ans:1,exp:"L'Edge Computing traite les données au plus près de leur source plutôt que de tout envoyer au cloud central. Avantages : latence réduite (<1ms possible), bande passante économisée, fonctionnement hors connexion. Idéal pour IoT et IA embarquée."},
  {cat:"Cloud / DevOps",q:"Quelle est la différence entre IaaS, PaaS et SaaS ?",opts:["Ce sont des modèles de pricing identiques","IaaS = Infrastructure, PaaS = Plateforme, SaaS = Logiciel en tant que service","SaaS gère l'infrastructure, IaaS gère les apps","Ils sont identiques fonctionnellement"],ans:1,exp:"IaaS (AWS EC2, Azure VMs) : VMs et réseau virtualisés. PaaS (Heroku, App Engine) : plateforme gérée pour déployer du code. SaaS (Gmail, Salesforce) : logiciel clé en main. Niveau d'abstraction et de gestion croissants."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce qu'un fichier Dockerfile ?",opts:["Un fichier de configuration réseau","Un script décrivant comment construire une image Docker","Un fichier de base de données","Un fichier de déploiement Kubernetes"],ans:1,exp:"Le Dockerfile est un script texte décrivant les étapes pour construire une image Docker : image de base (FROM), commandes d'installation (RUN), copie de fichiers (COPY), port exposé (EXPOSE), commande de démarrage (CMD/ENTRYPOINT)."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que CI/CD ?",opts:["Customer Interface / Customer Delivery","Continuous Integration / Continuous Deployment — automatisation du build et déploiement","Code Inspection / Code Deployment","Central Integration / Cloud Delivery"],ans:1,exp:"CI (Continuous Integration) : tests automatiques à chaque push. CD : Continuous Delivery (déploiement auto jusqu'au staging) ou Deployment (déploiement auto en prod). Outils : GitHub Actions, GitLab CI, Jenkins. Permet des releases rapides et fiables."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce qu'une base de données NoSQL ?",opts:["Une base de données sans données","Une base de données non relationnelle adaptée aux données non structurées","Une base de données SQL améliorée","Un type de fichier JSON"],ans:1,exp:"NoSQL = Not Only SQL. Bases de données non relationnelles scalables horizontalement. 4 familles : Document (MongoDB), Clé-valeur (Redis, DynamoDB), Colonne (Cassandra), Graphe (Neo4j). Flexibilité du schéma, haute disponibilité."},
  {cat:"Cloud / DevOps",q:"MongoDB est :",opts:["Une base de données relationnelle","Une base de données NoSQL orientée documents","Un serveur web","Un protocole réseau"],ans:1,exp:"MongoDB est une base de données NoSQL orientée documents : les données sont stockées en BSON (JSON binaire) dans des collections. Schéma flexible, scalabilité horizontale native (sharding), très populaire avec Node.js."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce qu'un webhook ?",opts:["Une requête périodique d'un client vers un serveur","Une notification HTTP envoyée automatiquement par un serveur quand un événement survient","Un type de base de données","Un protocole IoT"],ans:1,exp:"Un webhook est une notification HTTP automatique (push) envoyée par un serveur à une URL configurée quand un événement survient. Opposé au polling (le client demande régulièrement). Ex : webhook GitHub pour déclencher un pipeline CI/CD."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que le Cache ?",opts:["Une copie temporaire de données pour accès rapide","Un type de base de données permanente","Un protocole réseau","Un système de chiffrement"],ans:0,exp:"Le cache est une couche de stockage temporaire rapide qui conserve les données fréquemment accédées pour éviter les recalculs ou accès répétés à la source. Redis est très utilisé comme cache distribué. Améliore drastiquement les performances."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que Redis ?",opts:["Un serveur web","Une base de données en mémoire ultra-rapide pour cache et sessions","Un langage de programmation","Un protocole réseau"],ans:1,exp:"Redis (Remote Dictionary Server) est un store in-memory ultra-rapide (<1ms). Structures de données avancées : strings, hashes, lists, sets, sorted sets. Utilisé comme cache, sessions, queues, pub/sub, leaderboards."},
  {cat:"Cloud / DevOps",q:"Dans un Dockerfile, que fait l'instruction 'EXPOSE 3000' ?",opts:["Ouvre le port 3000 sur internet directement","Documente que le conteneur écoute sur le port 3000","Démarre le serveur sur le port 3000","Bloque le port 3000"],ans:1,exp:"EXPOSE est une instruction documentaire qui indique que le conteneur écoute sur le port 3000. Elle n'ouvre pas réellement le port sur l'hôte. Pour exposer le port, il faut mapper avec -p lors du docker run : -p 8080:3000."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que JWT (JSON Web Token) ?",opts:["Un format de base de données","Un standard d'authentification stateless via token encodé","Un protocole réseau","Un format de fichier Docker"],ans:1,exp:"JWT = Header (algo) + Payload (claims) + Signature. Token auto-contenu, stateless : le serveur n'a pas besoin de stocker la session. Utilisé pour l'authentification API. Attention : ne jamais mettre de données sensibles dans le payload (décodable)."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que le CDN (Content Delivery Network) ?",opts:["Un protocole réseau","Un réseau de serveurs distribués qui livrent le contenu au plus proche de l'utilisateur","Un type de base de données","Un serveur cloud unique"],ans:1,exp:"Un CDN est un réseau de serveurs répartis géographiquement qui mettent en cache et livrent le contenu statique (images, JS, CSS, vidéos) depuis le serveur le plus proche de l'utilisateur. Réduit la latence et la charge du serveur d'origine."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que Git ?",opts:["Un langage de programmation","Un système de contrôle de version distribué","Un serveur web","Un protocole réseau"],ans:1,exp:"Git est le système de contrôle de version distribué créé par Linus Torvalds. Il permet de suivre les modifications du code, de travailler en branches, de collaborer (via GitHub/GitLab) et de revenir à des versions précédentes."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que Nginx ?",opts:["Une base de données","Un serveur web et proxy inverse performant","Un outil de conteneurisation","Un protocole IoT"],ans:1,exp:"Nginx est un serveur web haute performance et proxy inverse très populaire. Utilisé comme : serveur de fichiers statiques, reverse proxy pour les apps (Node.js, Python), load balancer, terminaison SSL. Plus performant qu'Apache sous forte charge."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce qu'une variable d'environnement ?",opts:["Une variable définie dans le code source","Une variable configurée dans l'environnement d'exécution (OS/conteneur)","Un type de base de données","Un fichier de configuration réseau"],ans:1,exp:"Les variables d'environnement sont configurées dans l'OS ou le conteneur, séparément du code. Utilisées pour les configurations sensibles (mots de passe, clés API) et les paramètres par environnement (dev/staging/prod). Pratique 12-Factor App."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que le principe 'Infrastructure as Code' (IaC) ?",opts:["Coder avec des outils matériels","Gérer l'infrastructure via des fichiers de configuration versionnés","Un protocole cloud","Un type de machine virtuelle"],ans:1,exp:"L'IaC gère l'infrastructure (serveurs, réseaux, bases de données) via du code versionné dans Git. Avantages : reproductibilité, automatisation, revue de code, rollback. Outils : Terraform (multi-cloud), Ansible (config management)."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que Terraform ?",opts:["Un serveur web","Un outil IaC pour provisionner des ressources cloud","Une base de données cloud","Un protocole de déploiement"],ans:1,exp:"Terraform (HashiCorp) est l'outil IaC déclaratif le plus populaire. Workflow : init → plan (preview des changements) → apply (exécution). Gère AWS, GCP, Azure, K8s et +1000 providers. État stocké dans un fichier tfstate."},
  {cat:"Cloud / DevOps",q:"En SQL, que fait la commande JOIN ?",opts:["Supprime des lignes","Combine des données de plusieurs tables","Crée une nouvelle table","Trie les données"],ans:1,exp:"JOIN combine les lignes de plusieurs tables selon une condition (généralement une clé étrangère). Types : INNER JOIN (intersection), LEFT/RIGHT JOIN (toutes les lignes d'un côté), FULL OUTER JOIN (union). Fondamental pour les bases relationnelles."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce qu'une API (Application Programming Interface) ?",opts:["Une interface graphique utilisateur","Un contrat permettant à des applications de communiquer entre elles","Un type de base de données","Un protocole réseau"],ans:1,exp:"Une API est un contrat (interface) qui définit comment des applications peuvent communiquer entre elles. Elle expose des fonctionnalités via des endpoints. Types : REST, GraphQL, gRPC, WebSocket. Fondement de l'intégration logicielle moderne."},
  {cat:"Cloud / DevOps",q:"Quel est l'avantage principal de l'Edge Computing par rapport au Cloud ?",opts:["Plus de stockage","Réduction de la latence et traitement local des données","Meilleure sécurité uniquement","Plus de puissance de calcul"],ans:1,exp:"L'Edge Computing réduit la latence en traitant les données localement (près de la source) plutôt que de tout envoyer au cloud central. Crucial pour les applications temps-réel (IoT, véhicules autonomes, RA/RV)."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce que Serverless Computing ?",opts:["Informatique sans aucun serveur","Modèle où le cloud provider gère l'infrastructure, facturation à l'usage","Un serveur sans système d'exploitation","Un protocole sans état"],ans:1,exp:"Serverless (FaaS - Function as a Service) : le cloud provider gère automatiquement les serveurs. Le développeur déploie uniquement des fonctions. Facturation à l'exécution. Exemples : AWS Lambda, GCP Cloud Functions. Scaling automatique de 0 à N."},
  {cat:"Cloud / DevOps",q:"Qu'est-ce qu'un microservice 'stateless' ?",opts:["Il stocke l'état dans sa mémoire locale","Il ne conserve aucun état entre les requêtes — chaque requête est indépendante","Il utilise une base de données locale","Il est toujours disponible"],ans:1,exp:"Un microservice stateless ne stocke aucun état en mémoire entre les requêtes. Chaque requête contient toutes les informations nécessaires. Avantage majeur : scalabilité horizontale facile (n'importe quelle instance peut traiter n'importe quelle requête)."},
];

let quizQ=[],curQ=0,score=0,correct=0,wrong=0,skipped=0;
let timerInterval=null,autoNextTO=null,chronoInterval=null;
let timeLeft=TIME_PER_Q,answered=false,history=[];
let globalSecsElapsed=0;

function shuffle(a){return[...a].sort(()=>Math.random()-0.5);}

function startQuiz(){
  quizQ=[...questions];
  curQ=0;score=0;correct=0;wrong=0;skipped=0;history=[];
  globalSecsElapsed=0;
  clearInterval(chronoInterval);
  updateChrono();
  chronoInterval=setInterval(()=>{
    globalSecsElapsed++;
    updateChrono();
  },1000);
  showScreen('quiz-screen');loadQ();
}

function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function fmt(s){
  const m=Math.floor(s/60),sec=s%60;
  return String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0');
}

function updateChrono(){
  const remaining=TOTAL_SECS-globalSecsElapsed;
  const el=document.getElementById('global-chrono');
  const bar=document.getElementById('chrono-bar');
  const elapsed=document.getElementById('chrono-elapsed');
  if(!el)return;
  if(remaining<=0){
    el.textContent='00:00';
    bar.style.width='0%';
    clearInterval(chronoInterval);
    return;
  }
  el.textContent=fmt(remaining);
  elapsed.textContent=fmt(globalSecsElapsed);
  bar.style.width=(remaining/TOTAL_SECS*100)+'%';
  // couleurs selon temps restant
  el.className='chrono-time';
  bar.style.background='var(--neon)';
  bar.style.boxShadow='0 0 6px var(--neon)';
  if(remaining<=300){ // 5 min
    el.classList.add('warn');
    bar.style.background='var(--warn)';
    bar.style.boxShadow='0 0 6px var(--warn)';
  }
  if(remaining<=60){ // 1 min
    el.classList.remove('warn');
    el.classList.add('danger');
    bar.style.background='var(--danger)';
    bar.style.boxShadow='0 0 6px var(--danger)';
  }
}

function loadQ(){
  if(curQ>=quizQ.length){showResults();return;}
  answered=false;timeLeft=TIME_PER_Q;clearTO();
  const q=quizQ[curQ];

  document.getElementById('q-num').textContent=String(curQ+1).padStart(3,'0');
  document.getElementById('q-total').textContent=quizQ.length;
  document.getElementById('cat-display').textContent=q.cat;
  document.getElementById('q-category').textContent=q.cat;
  document.getElementById('q-text').textContent=q.q;
  document.getElementById('question-card').setAttribute('data-num',`Q${curQ+1}/${quizQ.length}`);
  document.getElementById('score-val').textContent=score;
  document.getElementById('progress-bar').style.width=(curQ/quizQ.length*100)+'%';
  document.getElementById('autonext-wrap').style.display='none';

  const labels=['A','B','C','D'];
  const grid=document.getElementById('options-grid');
  grid.innerHTML='';
  q.opts.forEach((opt,i)=>{
    const btn=document.createElement('button');
    btn.className='option-btn';
    btn.innerHTML=`<span class="option-label">[${labels[i]}]</span>${opt}`;
    btn.onclick=()=>selectAnswer(i,btn);
    grid.appendChild(btn);
  });

  startTimer();
}

function startTimer(){
  clearInterval(timerInterval);updateTimer();
  timerInterval=setInterval(()=>{
    timeLeft--;updateTimer();
    if(timeLeft<=0){
      clearInterval(timerInterval);
      if(!answered){
        answered=true;skipped++;
        history.push({q:quizQ[curQ],status:'skipped',chosen:-1});
        document.querySelectorAll('.option-btn').forEach(b=>b.disabled=true);
        launchAutoNext('bar-skip',500);
      }
    }
  },1000);
}

function updateTimer(){
  const bar=document.getElementById('timer-bar'),txt=document.getElementById('timer-text');
  bar.style.width=(timeLeft/TIME_PER_Q*100)+'%';txt.textContent=timeLeft;
  if(timeLeft<=5){bar.classList.add('danger');txt.classList.add('danger');}
  else{bar.classList.remove('danger');txt.classList.remove('danger');}
}

function selectAnswer(idx,btn){
  if(answered)return;
  answered=true;clearInterval(timerInterval);
  const q=quizQ[curQ];
  document.querySelectorAll('.option-btn').forEach(b=>b.disabled=true);

  if(idx===q.ans){
    btn.classList.add('flash-correct');
    correct++;score+=Math.ceil(timeLeft*2);
    document.getElementById('score-val').textContent=score;
    history.push({q,status:'correct',chosen:idx});
    launchAutoNext('bar-correct',700);
  } else {
    btn.classList.add('flash-wrong');
    wrong++;
    history.push({q,status:'wrong',chosen:idx});
    launchAutoNext('bar-wrong',700);
  }
}

function launchAutoNext(barCls,delay){
  const wrap=document.getElementById('autonext-wrap');
  const bar=document.getElementById('autonext-bar');
  wrap.style.display='block';
  bar.className='autonext-bar '+barCls;
  bar.style.transition='none';bar.style.width='100%';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    bar.style.transition=`width ${delay}ms linear`;
    bar.style.width='0%';
  }));
  clearTO();
  autoNextTO=setTimeout(()=>nextQ(),delay);
}

function clearTO(){clearTimeout(autoNextTO);autoNextTO=null;}

function nextQ(){
  clearTO();clearInterval(timerInterval);
  curQ++;
  if(curQ>=quizQ.length){showResults();return;}
  loadQ();
}

function toggle(id){
  const el=document.getElementById(id);
  el.style.display=el.style.display==='none'?'block':'none';
}


function showResults(){
  clearInterval(timerInterval);clearTO();clearInterval(chronoInterval);
  const pct=Math.round(correct/quizQ.length*100);
  document.getElementById('final-score').textContent=pct+'%';
  document.getElementById('r-correct').textContent=correct;
  document.getElementById('r-wrong').textContent=wrong;
  document.getElementById('r-skipped').textContent=skipped;
  document.getElementById('r-time').textContent=fmt(globalSecsElapsed);

  let title,msg;
  if(pct>=90){title='🏆 ELITE HACKER';msg='> ACCÈS_NIVEAU : ROOT — Maîtrise exceptionnelle. Tu es prêt(e) pour Technovore !';}
  else if(pct>=75){title='⚡ SENIOR DEV';msg='> ACCÈS_NIVEAU : ADMIN — Très bonne maîtrise. Revois les erreurs pour être parfait(e).';}
  else if(pct>=60){title='▲ INTERMEDIATE';msg='> ACCÈS_NIVEAU : USER — Bonnes bases. Concentre-toi sur les thèmes en rouge.';}
  else if(pct>=40){title='◈ SCRIPT KIDDIE';msg='> ACCÈS_NIVEAU : GUEST — Lacunes importantes. Étudie les explications ci-dessous.';}
  else{title='⚠ SYSTEM BREACH';msg='> ACCÈS_NIVEAU : DENIED — Retourne aux fondamentaux avant le hackathon.';}

  document.getElementById('result-title').textContent=title;
  document.getElementById('grade-msg').textContent=msg;

  const catStats={};
  history.forEach(h=>{
    const c=h.q.cat;
    if(!catStats[c])catStats[c]={total:0,ok:0};
    catStats[c].total++;
    if(h.status==='correct')catStats[c].ok++;
  });
  const catEl=document.getElementById('cat-stats');catEl.innerHTML='';
  Object.entries(catStats).forEach(([cat,s])=>{
    const p=Math.round(s.ok/s.total*100);
    const color=p>=70?'var(--neon)':p>=40?'var(--warn)':'var(--danger)';
    catEl.innerHTML+=`<div class="cat-row">
      <div class="cat-name">${cat}</div>
      <div class="cat-bar-bg"><div class="cat-bar-fill" style="width:${p}%;background:${color};box-shadow:0 0 6px ${color};"></div></div>
      <div class="cat-pct" style="color:${color}">${s.ok}/${s.total} (${p}%)</div>
    </div>`;
  });

  const wl=document.getElementById('list-wrong'),sl=document.getElementById('list-skipped'),cl=document.getElementById('list-correct');
  wl.innerHTML='';sl.innerHTML='';cl.innerHTML='';
  const LBL=['A','B','C','D'];
  let wc=0,sc=0,cc=0;

  history.forEach((h,i)=>{
    const q=h.q;
    let optsHTML='';
    q.opts.forEach((opt,oi)=>{
      let cls='ri-opt';
      if(oi===q.ans&&h.status==='skipped')cls+=' opt-skipped';
      else if(oi===q.ans)cls+=' opt-correct';
      else if(oi===h.chosen&&h.status==='wrong')cls+=' opt-wrong';
      optsHTML+=`<div class="${cls}">[${LBL[oi]}] ${opt}${oi===q.ans?' ✓':''}${oi===h.chosen&&h.status==='wrong'?' ✗':''}</div>`;
    });

    const html=`<div class="review-item item-${h.status}">
      <div class="ri-top">
        <span class="ri-num">#${i+1}</span>
        <span class="ri-cat ${h.status}">${q.cat}</span>
        <div class="ri-q">${q.q}</div>
      </div>
      <div class="ri-opts">${optsHTML}</div>
      <div class="ri-exp"><strong>// EXPLICATION :</strong><br>${q.exp}</div>
    </div>`;

    if(h.status==='wrong'){wl.innerHTML+=html;wc++;}
    else if(h.status==='skipped'){sl.innerHTML+=html;sc++;}
    else{cl.innerHTML+=html;cc++;}
  });

  document.getElementById('title-wrong').textContent=`// ERREURS — ${wc} question${wc!==1?'s':''}`;
  document.getElementById('title-skipped').textContent=`// PASSÉES — ${sc} question${sc!==1?'s':''}`;
  document.getElementById('title-correct').textContent=`// RÉUSSIES — ${cc} question${cc!==1?'s':''}`;

  if(wc===0)wl.innerHTML='<div style="color:#1a3a1a;padding:14px;font-size:12px;">// Aucune erreur — Parfait !</div>';
  if(sc===0)sl.innerHTML='<div style="color:#1a3a1a;padding:14px;font-size:12px;">// Aucune question passée.</div>';

  showScreen('result-screen');window.scrollTo(0,0);
}

function restartQuiz(){showScreen('start-screen');}
