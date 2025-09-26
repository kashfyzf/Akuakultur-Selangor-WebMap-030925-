ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([100.895690, 3.748012, 100.902393, 3.751600]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'Open Street Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_SgBantingOSM_2 = new ol.format.GeoJSON();
var features_SgBantingOSM_2 = format_SgBantingOSM_2.readFeatures(json_SgBantingOSM_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgBantingOSM_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgBantingOSM_2.addFeatures(features_SgBantingOSM_2);
var lyr_SgBantingOSM_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgBantingOSM_2,
maxResolution:280.0446615226196,
 
                style: style_SgBantingOSM_2,
                popuplayertitle: 'Sg Banting (OSM)',
                interactive: true,
                title: '<img src="styles/legend/SgBantingOSM_2.png" /> Sg Banting (OSM)'
            });
var format_SgGeriangOSM_3 = new ol.format.GeoJSON();
var features_SgGeriangOSM_3 = format_SgGeriangOSM_3.readFeatures(json_SgGeriangOSM_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgGeriangOSM_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgGeriangOSM_3.addFeatures(features_SgGeriangOSM_3);
var lyr_SgGeriangOSM_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgGeriangOSM_3,
maxResolution:280.0446615226196,
 
                style: style_SgGeriangOSM_3,
                popuplayertitle: 'Sg Geriang (OSM)',
                interactive: true,
                title: '<img src="styles/legend/SgGeriangOSM_3.png" /> Sg Geriang (OSM)'
            });
var format_SgSelangorOSM_4 = new ol.format.GeoJSON();
var features_SgSelangorOSM_4 = format_SgSelangorOSM_4.readFeatures(json_SgSelangorOSM_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SgSelangorOSM_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SgSelangorOSM_4.addFeatures(features_SgSelangorOSM_4);
var lyr_SgSelangorOSM_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SgSelangorOSM_4,
maxResolution:280.0446615226196,
 
                style: style_SgSelangorOSM_4,
                popuplayertitle: 'Sg Selangor (OSM)',
                interactive: true,
                title: '<img src="styles/legend/SgSelangorOSM_4.png" /> Sg Selangor (OSM)'
            });
var format_Outflow_5 = new ol.format.GeoJSON();
var features_Outflow_5 = format_Outflow_5.readFeatures(json_Outflow_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Outflow_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Outflow_5.addFeatures(features_Outflow_5);
var lyr_Outflow_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Outflow_5,
maxResolution:4.200669922839294,
 
                style: style_Outflow_5,
                popuplayertitle: 'Outflow',
                interactive: true,
                title: '<img src="styles/legend/Outflow_5.png" /> Outflow'
            });
var format_Inflow_6 = new ol.format.GeoJSON();
var features_Inflow_6 = format_Inflow_6.readFeatures(json_Inflow_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Inflow_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Inflow_6.addFeatures(features_Inflow_6);
var lyr_Inflow_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Inflow_6,
maxResolution:4.200669922839294,
 
                style: style_Inflow_6,
                popuplayertitle: 'Inflow',
                interactive: true,
                title: '<img src="styles/legend/Inflow_6.png" /> Inflow'
            });
var format_Discharge_7 = new ol.format.GeoJSON();
var features_Discharge_7 = format_Discharge_7.readFeatures(json_Discharge_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Discharge_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Discharge_7.addFeatures(features_Discharge_7);
var lyr_Discharge_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Discharge_7,
maxResolution:8.401339845678589,
 
                style: style_Discharge_7,
                popuplayertitle: 'Discharge',
                interactive: true,
                title: '<img src="styles/legend/Discharge_7.png" /> Discharge'
            });
var format_WaterSource_8 = new ol.format.GeoJSON();
var features_WaterSource_8 = format_WaterSource_8.readFeatures(json_WaterSource_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_WaterSource_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WaterSource_8.addFeatures(features_WaterSource_8);
var lyr_WaterSource_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WaterSource_8,
maxResolution:8.401339845678589,
 
                style: style_WaterSource_8,
                popuplayertitle: 'Water Source',
                interactive: true,
                title: '<img src="styles/legend/WaterSource_8.png" /> Water Source'
            });
var format_SamplingStn_9 = new ol.format.GeoJSON();
var features_SamplingStn_9 = format_SamplingStn_9.readFeatures(json_SamplingStn_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SamplingStn_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SamplingStn_9.addFeatures(features_SamplingStn_9);
var lyr_SamplingStn_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SamplingStn_9,
maxResolution:8.401339845678589,
 
                style: style_SamplingStn_9,
                popuplayertitle: 'Sampling Stn',
                interactive: true,
                title: '<img src="styles/legend/SamplingStn_9.png" /> Sampling Stn'
            });
var group_AkuakulturSelangor = new ol.layer.Group({
                                layers: [lyr_SgBantingOSM_2,lyr_SgGeriangOSM_3,lyr_SgSelangorOSM_4,lyr_Outflow_5,lyr_Inflow_6,lyr_Discharge_7,lyr_WaterSource_8,lyr_SamplingStn_9,],
                                fold: 'open',
                                title: 'Akuakultur Selangor'});

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_SgBantingOSM_2.setVisible(true);lyr_SgGeriangOSM_3.setVisible(true);lyr_SgSelangorOSM_4.setVisible(true);lyr_Outflow_5.setVisible(true);lyr_Inflow_6.setVisible(true);lyr_Discharge_7.setVisible(true);lyr_WaterSource_8.setVisible(true);lyr_SamplingStn_9.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatellite_1,group_AkuakulturSelangor];
lyr_SgBantingOSM_2.set('fieldAliases', {'full_id': 'full_id', 'name': 'name', });
lyr_SgGeriangOSM_3.set('fieldAliases', {'full_id': 'full_id', 'name': 'name', });
lyr_SgSelangorOSM_4.set('fieldAliases', {'full_id': 'full_id', 'name': 'name', });
lyr_Outflow_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Inflow_6.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Discharge_7.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_WaterSource_8.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_SamplingStn_9.set('fieldAliases', {'Syarikat': 'Syarikat', 'Alamat': 'Alamat', 'Spesies': 'Spesies', 'Stn': 'Stn', 'Koordinat': 'Koordinat', 'Lat (y)': 'Lat (y)', 'Long (x)': 'Long (x)', 'Catatan': 'Catatan', });
lyr_SgBantingOSM_2.set('fieldImages', {'full_id': 'TextEdit', 'name': 'TextEdit', });
lyr_SgGeriangOSM_3.set('fieldImages', {'full_id': 'TextEdit', 'name': 'TextEdit', });
lyr_SgSelangorOSM_4.set('fieldImages', {'full_id': 'TextEdit', 'name': 'TextEdit', });
lyr_Outflow_5.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_Inflow_6.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_Discharge_7.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_WaterSource_8.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_SamplingStn_9.set('fieldImages', {'Syarikat': 'TextEdit', 'Alamat': 'TextEdit', 'Spesies': 'TextEdit', 'Stn': 'TextEdit', 'Koordinat': 'TextEdit', 'Lat (y)': 'TextEdit', 'Long (x)': 'TextEdit', 'Catatan': 'TextEdit', });
lyr_SgBantingOSM_2.set('fieldLabels', {'full_id': 'hidden field', 'name': 'no label', });
lyr_SgGeriangOSM_3.set('fieldLabels', {'full_id': 'hidden field', 'name': 'no label', });
lyr_SgSelangorOSM_4.set('fieldLabels', {'full_id': 'hidden field', 'name': 'no label', });
lyr_Outflow_5.set('fieldLabels', {'id': 'hidden field', 'Name': 'no label', });
lyr_Inflow_6.set('fieldLabels', {'id': 'hidden field', 'Name': 'no label', });
lyr_Discharge_7.set('fieldLabels', {'id': 'hidden field', 'Name': 'no label', });
lyr_WaterSource_8.set('fieldLabels', {'id': 'hidden field', 'Name': 'no label', });
lyr_SamplingStn_9.set('fieldLabels', {'Syarikat': 'inline label - always visible', 'Alamat': 'hidden field', 'Spesies': 'inline label - always visible', 'Stn': 'inline label - always visible', 'Koordinat': 'hidden field', 'Lat (y)': 'hidden field', 'Long (x)': 'hidden field', 'Catatan': 'inline label - always visible', });
lyr_SamplingStn_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});