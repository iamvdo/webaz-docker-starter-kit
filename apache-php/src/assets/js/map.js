// Initialiser la map
var map = new ol.Map({
    target: 'map',
    view: new ol.View({
        center: ol.proj.fromLonLat([2.35, 48.85]),
        zoom: 12,
    }),
});

// Initialiser la couche OSM
var layer = new ol.layer.Tile({
    source: new ol.source.XYZ({
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    })
});


map.addLayer(layer);

// Ajout des markers des spots a retrouver
var marker_fontainebleau = new ol.layer.Vector({
    source: new ol.source.Vector({
        features: [
            new ol.Feature(new ol.geom.Point(ol.proj.fromLonLat([2.5062947, 48.4104619]))),
        ],
    }),
    style: new ol.style.Style({
        image: new ol.style.Icon({
            src: 'assets/img/soudain_seul.jpg',  // chemin de ton image
            scale: 0.5,                        // réduit l'image (1 = taille d'origine)
            anchor: [0.5, 1],                  // point de l'image posé sur la coordonnée
        }),
    }),
});
map.addLayer(marker_fontainebleau);

var marker_verdon = new ol.layer.Vector({
    source: new ol.source.Vector({
        features: [
            new ol.Feature(new ol.geom.Point(ol.proj.fromLonLat([6.360556, 43.734444]))),
        ],
    }),
    // style: new ol.style.Style({
    //     image: new ol.style.Icon({
    //         src: '/assets/images/verdon.png',  // chemin de ton image
    //         scale: 0.1,                        // réduit l'image (1 = taille d'origine)
    //         anchor: [0.5, 1],                  // point de l'image posé sur la coordonnée
    //     }),
    // }),
});
map.addLayer(marker_verdon);

// var monVecLayer = ol.layer.Vector({
//     source: new ol.source.Vector(),
//     style: new ol.style.Style({
//         stroke: new ol.style.Stroke({
//             color: 'red',
//             width: 5,
//         }),
//     }),
// });

// map.addLayer(monVecLayer);

// var wmsSource = layer.getSource();

// map.on('click', (evt) => {
//     monVecLayer.getSource().clear();
//     let viewResolution = map.getView().getResolution();
//     let url = wmsSource.getFeatureInfoUrl(
//         evt.coordinate, // la coordonnée cliquée
//         viewResolution,
//         'EPSG:3857', // projection par défaut dans OpenLayers
//         {'INFO_FORMAT': 'application/json'} // format de retour souhaité
//     );
//     console.log("ICI", url);
//     fetch(url)
//     .then(result => result.json())
//     .then(r => {
//         let features = new ol.format.GeoJSON().readFeatures(r)
//         monVecLayer.getSource().addFeatures(features)
//     })
// });


