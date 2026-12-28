// ============================================================
// AMHARA REDD+
// NDVI CONDITION AND CHANGE ANALYSIS
// Existing merged raster | 1,522 cleaned restoration sites
// Green >= 0.30 | Red < 0.30
// ============================================================

//// 1. LOAD EXISTING ASSETS
// Replace these placeholders with your own private GEE asset IDs
// before running the script in Google Earth Engine.

var sites = ee.FeatureCollection(
  'YOUR_GEE_SITE_ASSET_ID'
);

var raster = ee.Image(
  'YOUR_GEE_SIX_BAND_RASTER_ASSET_ID'
);

// 2. PRESERVE SOURCE RASTER GRID
var rasterProjection = raster.select('b1').projection();
var rasterCrs = 'EPSG:4326';

var rasterTransform = [
  0.00026949458523585647,
  0,
  38.469004569492334,
  0,
  -0.00026949458523585647,
  11.787962652801598
];

// 3. SELECT NDVI BANDS
var ndvi2017 = raster.select('b1').rename('NDVI_2017');
var ndvi2025 = raster.select('b3').rename('NDVI_2025');
var ndviChange = raster.select('b5').rename('NDVI_Change');

// 4. CLASSIFY NDVI
// 1 = Green (NDVI >= 0.30)
// 0 = Red (NDVI < 0.30)
var threshold = 0.30;

var class2017 = ndvi2017.gte(threshold)
  .rename('NDVI_Condition_2017');

var class2025 = ndvi2025.gte(threshold)
  .rename('NDVI_Condition_2025');

// 5. CALCULATE PIXEL AREA IN HECTARES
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

// 6. BUILD STATISTICS IMAGE
var statisticsImage = ndvi2017
  .addBands(ndvi2025)
  .addBands(ndviChange)
  .addBands(green2017)
  .addBands(red2017)
  .addBands(green2025)
  .addBands(red2025);

// 7. STATISTICS REDUCER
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

// 8. SITE-LEVEL STATISTICS
// Use exact source raster CRS and affine transform.
// Do not combine scale with crsTransform.

var siteResults = statisticsImage.reduceRegions({
  collection: sites,
  reducer: statsReducer,
  crs: rasterCrs,
  crsTransform: rasterTransform,
  tileScale: 8,
  maxPixelsPerRegion: 1e8
});

// 9. ADD AREA PERCENTAGES SAFELY
siteResults = siteResults.map(function(feature) {

  // Handle missing area sums safely.
  var green17 = ee.Number(
    ee.Algorithms.If(
      feature.get('GreenArea2017_ha_sum'),
      feature.get('GreenArea2017_ha_sum'),
      0
    )
  );

  var red17 = ee.Number(
    ee.Algorithms.If(
      feature.get('RedArea2017_ha_sum'),
      feature.get('RedArea2017_ha_sum'),
      0
    )
  );

  var green25 = ee.Number(
    ee.Algorithms.If(
      feature.get('GreenArea2025_ha_sum'),
      feature.get('GreenArea2025_ha_sum'),
      0
    )
  );

  var red25 = ee.Number(
    ee.Algorithms.If(
      feature.get('RedArea2025_ha_sum'),
      feature.get('RedArea2025_ha_sum'),
      0
    )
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

// 10. MAP VISUALIZATION
Map.addLayer(
  class2017  .clipToCollection(sites)
  .setDefaultProjection(rasterProjection),
  {
    min: 0,
    max: 1,
    palette: ['#D62828', '#168344']
  },
  'NDVI Condition 2017'
);

Map.addLayer(
  class2025.clipToCollection(sites),
  {
    min: 0,
    max: 1,
    palette: ['#D62828', '#168344']
  },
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

// 11. CONSOLE VALIDATION
print('CLEANED SITE COUNT:', sites.size());
print('STATISTICS RECORD COUNT:', siteResults.size());

print('SOURCE RASTER PROJECTION:', rasterProjection);
print('SOURCE RASTER TRANSFORM:', rasterTransform);

print('NDVI BAND MAPPING:', [
  'b1 = NDVI 2017',
  'b3 = NDVI 2025',
  'b5 = NDVI Change'
]);

print('CLASSIFICATION THRESHOLD:', threshold);
print('SAMPLE SITE STATISTICS:', siteResults.first());

// 12. EXPORT SITE-LEVEL CSV
Export.table.toDrive({
  collection: siteResults,
  description: 'Amhara_1522_NDVI_Site_Statistics',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_1522_NDVI_Site_Statistics',
  fileFormat: 'CSV'
});

// 13. BUILD FINAL THREE-BAND GEOTIFF
var exportImage = class2017
  .toFloat()
  .addBands(class2025.toFloat())
  .addBands(ndviChange.toFloat())
  .clipToCollection(sites)
  .setDefaultProjection(rasterProjection);

print('EXPORT BAND NAMES:', exportImage.bandNames());
print('EXPORT BAND TYPES:', exportImage.bandTypes());

// 14. EXPORT GEOTIFF
Export.image.toDrive({
  image: exportImage,
  description: 'Amhara_1522_NDVI_Condition_Change',
  folder: 'Amhara_REDD_Results',
  fileNamePrefix: 'Amhara_1522_NDVI_Condition_Change',
  region: ee.Geometry.Rectangle([
  38.469004569492334,
  10.337273300476983,
  40.07195836247521,
  11.787962652801598
], 'EPSG:4326', false),
  crs: rasterCrs,
  crsTransform: rasterTransform,
  maxPixels: 1e13,
  fileFormat: 'GeoTIFF',
  formatOptions: {
    cloudOptimized: true
  }
});

print('NDVI CONDITION AND CHANGE EXPORTS CONFIGURED.');