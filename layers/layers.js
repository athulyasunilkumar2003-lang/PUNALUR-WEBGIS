var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Punalur_1 = new ol.format.GeoJSON();
var features_Punalur_1 = format_Punalur_1.readFeatures(json_Punalur_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Punalur_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Punalur_1.addFeatures(features_Punalur_1);
var lyr_Punalur_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Punalur_1, 
                style: style_Punalur_1,
                popuplayertitle: 'Punalur',
                interactive: true,
                title: '<img src="styles/legend/Punalur_1.png" /> Punalur'
            });
var format_pointclipped_2 = new ol.format.GeoJSON();
var features_pointclipped_2 = format_pointclipped_2.readFeatures(json_pointclipped_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pointclipped_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pointclipped_2.addFeatures(features_pointclipped_2);
var lyr_pointclipped_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pointclipped_2, 
                style: style_pointclipped_2,
                popuplayertitle: 'pointclipped',
                interactive: true,
    title: 'pointclipped<br />\
    <img src="styles/legend/pointclipped_2_0.png" /> akshya centre<br />\
    <img src="styles/legend/pointclipped_2_1.png" /> aganwadi<br />\
    <img src="styles/legend/pointclipped_2_2.png" /> ration shop<br />' });
var format_lineclipped_3 = new ol.format.GeoJSON();
var features_lineclipped_3 = format_lineclipped_3.readFeatures(json_lineclipped_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lineclipped_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lineclipped_3.addFeatures(features_lineclipped_3);
var lyr_lineclipped_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lineclipped_3, 
                style: style_lineclipped_3,
                popuplayertitle: 'line clipped',
                interactive: true,
    title: 'line clipped<br />\
    <img src="styles/legend/lineclipped_3_0.png" /> cycleway<br />\
    <img src="styles/legend/lineclipped_3_1.png" /> footway<br />\
    <img src="styles/legend/lineclipped_3_2.png" /> living_street<br />\
    <img src="styles/legend/lineclipped_3_3.png" /> path<br />\
    <img src="styles/legend/lineclipped_3_4.png" /> primary<br />\
    <img src="styles/legend/lineclipped_3_5.png" /> residential<br />\
    <img src="styles/legend/lineclipped_3_6.png" /> road<br />\
    <img src="styles/legend/lineclipped_3_7.png" /> secondary<br />\
    <img src="styles/legend/lineclipped_3_8.png" /> secondary_link<br />\
    <img src="styles/legend/lineclipped_3_9.png" /> service<br />\
    <img src="styles/legend/lineclipped_3_10.png" /> steps<br />\
    <img src="styles/legend/lineclipped_3_11.png" /> tertiary<br />\
    <img src="styles/legend/lineclipped_3_12.png" /> track<br />\
    <img src="styles/legend/lineclipped_3_13.png" /> trunk<br />\
    <img src="styles/legend/lineclipped_3_14.png" /> trunk_link<br />\
    <img src="styles/legend/lineclipped_3_15.png" /> unclassified<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Punalur_1.setVisible(true);lyr_pointclipped_2.setVisible(true);lyr_lineclipped_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Punalur_1,lyr_pointclipped_2,lyr_lineclipped_3];
lyr_Punalur_1.set('fieldAliases', {'boundary': 'boundary', 'name': 'name', 'political_division': 'political_division', 'type': 'type', 'wikidata': 'wikidata', 'wikipedia': 'wikipedia', });
lyr_pointclipped_2.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'name': 'name', 'barrier': 'barrier', 'highway': 'highway', 'ref': 'ref', 'address': 'address', 'is_in': 'is_in', 'place': 'place', 'man_made': 'man_made', 'other_tags': 'other_tags', 'mycode': 'mycode', });
lyr_lineclipped_3.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'name': 'name', 'highway': 'highway', 'waterway': 'waterway', 'aerialway': 'aerialway', 'barrier': 'barrier', 'man_made': 'man_made', 'railway': 'railway', 'z_order': 'z_order', 'other_tags': 'other_tags', });
lyr_Punalur_1.set('fieldImages', {'boundary': 'TextEdit', 'name': 'TextEdit', 'political_division': 'TextEdit', 'type': 'TextEdit', 'wikidata': 'TextEdit', 'wikipedia': 'TextEdit', });
lyr_pointclipped_2.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'name': 'TextEdit', 'barrier': 'TextEdit', 'highway': 'TextEdit', 'ref': 'TextEdit', 'address': 'TextEdit', 'is_in': 'TextEdit', 'place': 'TextEdit', 'man_made': 'TextEdit', 'other_tags': 'TextEdit', 'mycode': 'Range', });
lyr_lineclipped_3.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'name': 'TextEdit', 'highway': 'TextEdit', 'waterway': 'TextEdit', 'aerialway': 'TextEdit', 'barrier': 'TextEdit', 'man_made': 'TextEdit', 'railway': 'TextEdit', 'z_order': 'Range', 'other_tags': 'TextEdit', });
lyr_Punalur_1.set('fieldLabels', {'boundary': 'no label', 'name': 'inline label - always visible', 'political_division': 'inline label - always visible', 'type': 'inline label - always visible', 'wikidata': 'no label', 'wikipedia': 'no label', });
lyr_pointclipped_2.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'name': 'no label', 'barrier': 'no label', 'highway': 'no label', 'ref': 'no label', 'address': 'no label', 'is_in': 'no label', 'place': 'no label', 'man_made': 'no label', 'other_tags': 'no label', 'mycode': 'no label', });
lyr_lineclipped_3.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'name': 'no label', 'highway': 'no label', 'waterway': 'no label', 'aerialway': 'no label', 'barrier': 'no label', 'man_made': 'no label', 'railway': 'no label', 'z_order': 'no label', 'other_tags': 'no label', });
lyr_lineclipped_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});