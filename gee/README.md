# Google Earth Engine scripts


// ============================================================
// AMHARA REDD+ - NDVI CONDITION AND CHANGE
// Existing merged raster | 1,522 cleaned sites
// Green >= 0.30 | Red < 0.30
// ============================================================

// 1. LOAD EXISTING ASSETS
var sites = ee.FeatureCollection(
  'projects/alx-adama/assets/Amhara_SW_REDD_Sites_Clean_1522'
);

var raster = ee.Image(
  'projects/alx-adama/assets/Amhara_REDD_1522_Merged'
);

// 2. SELECT CONFIRMED NDVI BANDS
var ndvi2017 = raster.select('b1').rename('NDVI_2017');
var ndvi2025 = raster.select('b3').rename('NDVI_2025');
var ndviChange = raster.select('b5').rename('NDVI_Change');

var threshold = 0.30;

// 3. CLASSIFY NDVI
// 1 = Green (NDVI >= 0.30)
// 0 = Red (NDVI < 0.30)

var class2017 = ndvi2017.gte(threshold)
  .rename('NDVI_Class_2017')
  .toByte();

var class2025 = ndvi2025.gte(threshold)
  .rename('NDVI_Class_2025')
  .toByte();

// 4. CALCULATE PIXEL AREA IN HECTARES
var pixelAreaHa = ee.Image.pixelArea().divide(10000);

var green2017 = pixelAreaHa
  .updateMask(ndvi2017.gte(threshold))
  .rename('GreenArea2017_ha');

var red2017 = pixelAreaHa
  .updateMask(ndvi2017.lt(threshold))
  .rename('RedArea2017_ha');

var green2025 = pixelAreaHa
  .updateMask(ndvi2025.gte(threshold))
  .rename('GreenArea2025_ha');

var red2025 = pixelAreaHa
  .updateMask(ndvi2025.lt(threshold))
  .rename('RedArea2025_ha');

// 5. BUILD STATISTICS IMAGE
var statisticsImage = ndvi2017
  .addBands(ndvi2025)
  .addBands(ndviChange)
  .addBands(green2017)
  .addBands(red2017)
  .addBands(green2025)
  .addBands(red2025);

// 6. CALCULATE SITE-LEVEL STATISTICS
var statsReducer = ee.Reducer.mean()
  .combine({
    reducer2: ee.Reducer.minMax(),
    sharedInputs: true
  })
  .combine({
    reducer2: ee.Reducer.stdDev(),
    sharedInputs: true
  })
  .combine({
    reducer2: ee.Reducer.sum(),
    sharedInputs: true
  });

var siteResults = statisticsImage.reduceRegions({
  collection: sites,
  reducer: statsReducer,
  scale: 30,
  crs: raster.select('b1').projection(),
  tileScale: 8
});

// 7. ADD GREEN AND RED PERCENTAGES
siteResults = siteResults.map(function(feature) {
  var green17 = ee.Number(
    feature.get('GreenArea2017_ha_sum')
  );
  var red17 = ee.Number(
    feature.get('RedArea2017_ha_sum')
  );

  var green25 = ee.Number(
    feature.get('GreenArea2025_ha_sum')
  );
  var red25 = ee.Number(
    feature.get('RedArea2025_ha_sum')
  );

  var total17 = green17.add(red17);
  var total25 = green25.add(red25);

  var greenPct17 = ee.Algorithms.If(
    total17.gt(0),
    green17.divide(total17).multiply(100),
    null
  );

  var redPct17 = ee.Algorithms.If(
    total17.gt(0),
    red17.divide(total17).multiply(100),
    null
  );

  var greenPct25 = ee.Algorithms.If(
    total25.gt(0),
    green25.divide(total25).multiply(100),
    null
  );

  var redPct25 = ee.Algorithms.If(
    total25.gt(0),
    red25.divide(total25).multiply(100),
    null
  );

  return feature.set({
    GreenPct_2017: greenPct17,
    RedPct_2017: redPct17,
    GreenPct_2025: greenPct25,
    RedPct_2025: redPct25,
    GreenAreaChange_ha: green25.subtract(green17),
    RedAreaChange_ha: red25.subtract(red17)
  });
});

// 8. MAP VISUALIZATION
Map.addLayer(
  class2017.clipToCollection(sites),
  {min: 0, max: 1, palette: ['#D62828', '#168344']},
  'NDVI Condition 2017'
);

Map.addLayer(
  class2025.clipToCollection(sites),
  {min: 0, max: 1, palette: ['#D62828', '#168344']},
  'NDVI Condition 2025',
  true
);

Map.addLayer(
  ndviChange.clipToCollection(sites),
  {
    min: -0.5,
    max: 0.5,
    palette: ['#D62828', '#FFFFFF', '#168344']
  },
  'NDVI Change 2017-2025',
  false
);

Map.addLayer(
  sites.style({
    color: 'FFFFFF',
    fillColor: '00000000',
    width: 1
  }),
  {},
  'Restoration Site Boundaries'
);

Map.centerObject(sites, 8);

// 9. CONSOLE CHECKS
print('CLEANED SITE COUNT:', sites.size());
print('STATISTICS RECORD COUNT:', siteResults.size());
print('NDVI BAND MAPPING:', [
  'b1 = NDVI 2017',
  'b3 = NDVI 2025',
  'b5 = NDVI change'
]);

print('SAMPLE SITE STATISTICS:', siteResults.first());

// 10. EXPORT SITE-LEVEL CSV
Export.table.toDrive({
  collection: siteResults,
  description: 'Amhara_1522_NDVI_Site_Statistics',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_1522_NDVI_Site_Statistics',
  fileFormat: 'CSV'
});

// 11. EXPORT CLASSIFICATION AND CHANGE GEOTIFF
var finalRaster = class2017
  .addBands(class2025)
  .addBands(ndviChange)
  .toFloat();


Export.image.toDrive({
  image: finalRaster,
  description: 'Amhara_1522_NDVI_Condition_Change',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_1522_NDVI_Condition_Change',
  region: sites.geometry().bounds(1),
  crs: 'EPSG:4326',
  crsTransform: [
    0.00026949458523585647,
    0,
    38.469004569492334,
    0,
    -0.00026949458523585647,
    11.787962652801598
  ],
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF',
  formatOptions: {
    cloudOptimized: true
  }
});

print('NDVI EXPORT TASKS CONFIGURED.');

// ==========================================
// FIX NDVI CONDITION AND CHANGE DATA TYPES
// ==========================================

// 2017 classification: convert Byte to Float32
var classification2017 = ndvi2017
  .gte(0.30)
  .rename('NDVI_Condition_2017')
  .toFloat32();

// 2025 classification: convert Byte to Float32
var classification2025 = ndvi2025
  .gte(0.30)
  .rename('NDVI_Condition_2025')
  .toFloat32();

// NDVI change: Float32
var ndviChange = mergedRaster
  .select('b5')
  .rename('NDVI_Change')
  .toFloat();

// Combine all three bands
var exportImage = classification2017
  .addBands(classification2025)
  .addBands(ndviChange)
  .toFloat()
  .clipToCollection(sites);

// Verify band types
print('EXPORT BAND TYPES:', exportImage.bandTypes());
print('EXPORT BAND NAMES:', exportImage.bandNames());

// ==========================================
// EXPORT GEOTIFF
// ==========================================

Export.image.toDrive({
  image: exportImage,
  description: 'Amhara_1522_NDVI_Condition_Change',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_1522_NDVI_Condition_Change',
  region: sites.geometry(),
  crs: 'EPSG:4326',
  crsTransform: [
    0.00026949458523585647,
    0,
    38.469004569492334,
    0,
    -0.00026949458523585647,
    11.787962652801598
  ],
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF',
  formatOptions: {
    cloudOptimized: true
  }
});
