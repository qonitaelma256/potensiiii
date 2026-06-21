ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([629782.185560, 9198849.765922, 673450.618507, 9229417.668985]);
var wms_layers = [];

var format_PotensiPengembanganPariwiasatamalam_0 = new ol.format.GeoJSON();
var features_PotensiPengembanganPariwiasatamalam_0 = format_PotensiPengembanganPariwiasatamalam_0.readFeatures(json_PotensiPengembanganPariwiasatamalam_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_PotensiPengembanganPariwiasatamalam_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotensiPengembanganPariwiasatamalam_0.addFeatures(features_PotensiPengembanganPariwiasatamalam_0);
var lyr_PotensiPengembanganPariwiasatamalam_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotensiPengembanganPariwiasatamalam_0, 
                style: style_PotensiPengembanganPariwiasatamalam_0,
                popuplayertitle: 'Potensi Pengembangan Pariwiasata malam',
                interactive: true,
    title: 'Potensi Pengembangan Pariwiasata malam<br />\
    <img src="styles/legend/PotensiPengembanganPariwiasatamalam_0_0.png" /> Sangat Tinggi<br />\
    <img src="styles/legend/PotensiPengembanganPariwiasatamalam_0_1.png" /> Tinggi<br />\
    <img src="styles/legend/PotensiPengembanganPariwiasatamalam_0_2.png" /> Sedang<br />\
    <img src="styles/legend/PotensiPengembanganPariwiasatamalam_0_3.png" /> Rendah<br />\
    <img src="styles/legend/PotensiPengembanganPariwiasatamalam_0_4.png" /> Sangat Rendah<br />' });

lyr_PotensiPengembanganPariwiasatamalam_0.setVisible(true);
var layersList = [lyr_PotensiPengembanganPariwiasatamalam_0];
lyr_PotensiPengembanganPariwiasatamalam_0.set('fieldAliases', {'kategori': 'kategori', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'Norm_Mean': 'Norm_Mean', 'classify': 'classify', 'REMARK_4': 'REMARK_4', 'METADATA_4': 'METADATA_4', 'Kelas_NTL': 'Kelas_NTL', 'Kelas_Land': 'Kelas_Land', 'potensi': 'potensi', 'potensiFIN': 'potensiFIN', });
lyr_PotensiPengembanganPariwiasatamalam_0.set('fieldImages', {'kategori': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'Norm_Mean': 'TextEdit', 'classify': 'TextEdit', 'REMARK_4': 'TextEdit', 'METADATA_4': 'TextEdit', 'Kelas_NTL': 'TextEdit', 'Kelas_Land': 'TextEdit', 'potensi': 'TextEdit', 'potensiFIN': 'TextEdit', });
lyr_PotensiPengembanganPariwiasatamalam_0.set('fieldLabels', {'kategori': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WADMKD': 'hidden field', 'WADMKK': 'hidden field', 'WADMPR': 'hidden field', 'Norm_Mean': 'hidden field', 'classify': 'hidden field', 'REMARK_4': 'hidden field', 'METADATA_4': 'hidden field', 'Kelas_NTL': 'hidden field', 'Kelas_Land': 'hidden field', 'potensi': 'hidden field', 'potensiFIN': 'inline label - always visible', });
lyr_PotensiPengembanganPariwiasatamalam_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});