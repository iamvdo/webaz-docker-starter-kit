
// // Ajouter les objets objects à la carte
// Style créé une seule fois par photo
function creerStyle(photo) {
    return new ol.style.Style({
        image: new ol.style.Icon({
            src: '/assets/img/' + photo,
            scale: 0.1,
            anchor: [0.5, 0.5],
        }),
    });
}

Vue.createApp({
    // Données : CARNET DE GRIMPE
    data() {
        return {
            indication: null,
            afficher_code: false,
            code: null,
            carnet_de_grimpe: [], // liste des objets récupérés
            inventaire: [],
        };
    },

    // Construction de la page
    mounted() {
        // Initialiser la map
        this.map = new ol.Map({
            target: 'map',
            view: new ol.View({
                center: ol.proj.fromLonLat([2.60, 46.49]),
                zoom: 6,
            }),
        });

        // Initialiser la couche OSM
        this.layer = new ol.layer.Tile({
            source: new ol.source.XYZ({
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                maxZoom: 19,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            })
        });

        this.map.addLayer(this.layer);

        // Couche des objets
        this.couche_objets = new ol.source.Vector();
        this.map.addLayer(new ol.layer.Vector({ source: this.couche_objets }));

        this.chargerObjects();

        // Clic sur la carte : fonction fléchée pour que "this" reste l'application
        this.map.on('click', (event) => {
            this.map.forEachFeatureAtPixel(event.pixel, (feature) => {
                console.log("Click")
                this.recuperer(feature);
                return true;      // on s'arrête au premier objet trouvé
            });
        });
    },

    // Methodes
    methods: {
        // Charge les objets depuis l'API et crée les marqueurs
        chargerObjects() {
            fetch('/api/objets')
                .then(response => response.json())
                .then(objects => {
                    objects.forEach(object => {
                        var feature = new ol.Feature({ // récupération des attributs de la BDD
                            geometry: new ol.geom.Point(ol.proj.fromLonLat([object.lon, object.lat])),
                            id: object.id,
                            nom: object.nom,
                            photo: object.photo,
                            type_objet: object.type_objet,
                            id_bloque: object.id_bloque,
                            indice_bloque: object.indice_bloque,
                            indice: object.indice,
                            id_suivant: object.id_suivant,
                            code: object.code,
                        });
                        console.log(feature.get('id_bloque'))
                        var style = creerStyle(object.photo);
                        feature.setStyle((feat, resolution) => {
                            var zoom = this.map.getView().getZoomForResolution(resolution);
                            return zoom >= object.zoom_min ? style : null;
                        });
                        this.couche_objets.addFeature(feature);
                    });
                    // Afficher les indications du premier objet
                    console.log('LA',objects[0].id)
                    this.afficheIndications(objects[0].id);
                });
        },

        // Affiche indications
        afficheIndications(id) {
            fetch('/api/objets?id=' + id)
                .then(response => response.json())
                .then(object => {
                    this.indication = object;
                });

        },

        // Vérifie si l'objet nécessaire est dans le carnet de grimpe
        debloquerObjet(feature) {
            var id_bloque = feature.get('id_bloque');

            return this.carnet_de_grimpe.some(objet =>
                String(objet.id) === String(id_bloque)
            );
        },

        // Action au clic sur un objet récupérable
        recuperer(feature) {
            console.log('Récuperer :', feature)
            id = feature.get('id_bloque');

            // Si l'objet est récupérable :
            if (feature.get('type_objet') == 'recuperable'|| this.debloquerObjet(feature)) { // récupérable
                console.log('Recupérable')
                // 1 on ajoute l'objet à la liste : Vue met le carnet_de_grimpe à jour tout seul
                this.carnet_de_grimpe.push({
                    id: feature.get('id'),
                    nom: feature.get('nom'),
                    photo: feature.get('photo'),
                });
                // 2. on le retire de la carte
                this.couche_objets.removeFeature(feature);
                // 3. on actualise le panneau indications
                this.afficheIndications(feature.get('id_suivant'))

            // Si l'objet est bloqué par un code :
            } else if (feature.get('type_objet') == 'bloque_code') { // si l'objet est bloqué par un autre objet
                alert(feature.get('indice_bloque'));
                console.log('cet objet est un bloqué par un code');
                // 1. on propose la saisie d'un code
                this.afficher_code = true;
                // La suite après la validation du formulaire dans la fonction vérifier code

            // Si c'est un objet code
            } else if (feature.get('type_objet') == 'code') { 
                code = feature.get('code')
                alert("Le code de ta carte est : " + code);

            } else { // autre
                alert(feature.get('indice_bloque'));
            }
        },

        // Vérifier code
        verifierCode(id){
            console.log("Vérifier code");
            console.log(this.code);

            fetch('/api/objets?id=' + id)
                .then(response => response.json())
                .then(object => {
                    var vrai_code = object.code;
                    console.log(vrai_code);

                    // 2.  si le code est bon : on le retire de la carte
                    console.log(this.code)
                    if (this.code == vrai_code){
                        console.log("Bon code")
                        var feature = this.getFeature(id)
                        console.log("id ", id)
                        // 3. on l'ajoute à l'inventaire
                        this.carnet_de_grimpe.push({
                            id: 2,
                            nom: 'Van',
                            photo: 'van.jpg',
                        });
                        // 4. on le supprime de la couche
                        this.couche_objets.removeFeature(this.getFeature(2))
                        // 5. on actualise le panneau indications
                        this.afficheIndications(feature.get('id_suivant'))
                    } else {
                        alert("Le code n'est pas bon.");
                    };
                });
        },

        // acceder à une feature de la carte
        getFeature(id) {
            return this.couche_objets.getFeatures().find(feature =>
                String(feature.get('id')) === String(id)
            );
        },
    },
}).mount('#jeu');