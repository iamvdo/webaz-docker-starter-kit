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


var marker_fontainebleau = new ol.layer.Vector({
    source: new ol.source.Vector({
        features: [
            new ol.Feature(new ol.geom.Point(ol.proj.fromLonLat([2.5062947, 48.4104619]))),
        ],
    }),
});
map.addLayer(marker_fontainebleau);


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


