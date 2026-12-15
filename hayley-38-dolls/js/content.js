// EDIT ME: the photos, dolls and donation numbers the page uses.
// (Headlines and paragraphs are in index.html. Colors and fonts are at the top of css/site.css.)
window.PAGE = {
  // Slideshow, in order. "focus" is which height of the photo stays in view (0 = top, 100 = bottom).
  // The first slide is always the "make a wish" video; its image is the still shown before it plays.
  photos: [
    {src:'img/photos/wish-poster.jpg', focus:64, alt:'Two lit candles on a birthday cake with Hayley dolls'},
    {src:'img/photos/photo-03.jpg', focus:11, alt:'Hand-painted Hayley dolls between two lit pink candles'},
    {src:'img/photos/photo-09.jpg', focus:43, alt:'Dolls on a white cake with pink sprinkles'},
    {src:'img/photos/photo-16.jpg', focus:44, alt:'A pyramid of pink and black Happy Birthday Hayley Doll boxes'},
    {src:'img/photos/photo-14.jpg', focus:48, alt:'A Hayley doll on a slice of pink cake'},
    {src:'img/photos/photo-07.jpg', focus:50, alt:'A hand holding the birthday cake'},
    {src:'img/photos/photo-01.jpg', focus:34, alt:'Candlelight on a frosted cake'},
    {src:'img/photos/photo-02.jpg', focus:26, alt:'The dolls in a pool of sunlight'},
    {src:'img/photos/photo-04.jpg', focus:50, alt:'Hayley dolls framed by two candles'},
    {src:'img/photos/photo-05.jpg', focus:50, alt:'Three dolls on white frosting'},
    {src:'img/photos/photo-06.jpg', focus:40, alt:'Two striped candles over the dolls'},
    {src:'img/photos/photo-10.jpg', focus:37, alt:'The dolls seen from above'},
    {src:'img/photos/photo-11.jpg', focus:45, alt:'Sunlight across a pink birthday cake'},
    {src:'img/photos/photo-12.jpg', focus:49, alt:'Cake and dolls on a white tablecloth'},
    {src:'img/photos/photo-13.jpg', focus:50, alt:'The dolls gathered on a cake in the sun'},
    {src:'img/photos/photo-08.jpg', focus:44, alt:'Close-up of the hand-painted shirts'},
    {src:'img/photos/photo-15.jpg', focus:47, alt:'Dolls arranged into the number 38'}
  ],
  // Order of the dolls on the cake, top tier first. Numbers match img/dolls/doll-01 to doll-38.
  // Arranged so that matching outfits never stand side by side.
  dollOrder: [9,1,16,29,25, 4,27,6,13,17,35, 2,10,18,7,28,3,33,5, 24,30,12,38,8,21,15,36,20, 34,19,31,14,26,11,22,37,23,32],
  // Where each doll stands inside its picture, so every doll is the same size and its string can hang free:
  // [picture width, picture height, middle of the doll, bottom of the feet], measured in doll heights.
  dollFit: {
    1:[1.293,1.073,0.326,1.073], 2:[1.222,1.095,0.354,1.069], 3:[1.236,1.141,0.334,1.089], 4:[1.37,1.073,0.324,1.072],
    5:[1.56,1.143,0.312,1.084], 6:[1.146,1.23,0.32,1.084], 7:[1.344,1.064,0.298,1.062], 8:[1.409,1.083,0.326,1.083],
    9:[0.923,1.089,0.322,1.087], 10:[1.328,1.205,0.327,1.06], 11:[0.991,1.161,0.319,1.06], 12:[1.413,1.056,0.314,1.056],
    13:[1.516,1.051,0.314,1.049], 14:[1.358,1.149,0.327,1.082], 15:[1.216,1.242,0.323,1.062], 16:[1.492,1.047,0.334,1.047],
    17:[1.309,1.083,0.314,1.083], 18:[0.994,1.207,0.352,1.064], 19:[0.867,1.224,0.341,1.069], 20:[1.295,1.054,0.327,1.051],
    21:[1.241,1.099,0.323,1.099], 22:[1.193,1.163,0.328,1.085], 23:[1.122,1.161,0.325,1.05], 24:[1.264,1.058,0.312,1.056],
    25:[0.868,1.132,0.323,1.043], 26:[1.628,1.049,0.33,1.049], 27:[1.305,1.188,0.318,1.057], 28:[0.901,1.132,0.313,1.075],
    29:[0.816,1.224,0.339,1.073], 30:[0.894,1.258,0.336,1.109], 31:[1.072,1.23,0.33,1.07], 32:[0.848,1.174,0.319,1.061],
    33:[0.866,1.066,0.35,1.064], 34:[0.889,1.179,0.323,1.057], 35:[0.853,1.245,0.35,1.075], 36:[1.301,1.056,0.297,1.056],
    37:[1.431,1.062,0.333,1.039], 38:[1.222,1.087,0.328,1.085]
  },
  // How many dolls stand on each tier. Each list must add up to the number of dolls.
  tiersDesktop: [10,13,15],
  tiersPhone: [5,6,8,9,10],
  // Candles standing behind the dolls, for each tier from the top. Each pair is [gap, height]:
  // gap 1 is between the 1st and 2nd doll, and the matching candle on the right side is added automatically.
  // A .5 stands behind a doll instead of in a gap (7.5 is behind the 8th, the middle one of 15).
  // height is measured from the dolls' feet, in doll widths (a doll is about 1.45 tall; 2.5 is the tallest).
  candlesDesktop: [ [[2,2.15],[5,2.45]], [[1,2],[4,1.9]], [[1,1.9],[4,1.9],[7.5,2.45]] ],
  candlesPhone: [ [[1,2.3]], [[1,1.9],[3,1.9]], [[2,1.9],[4,1.9]], [[1,1.9],[3,1.9]], [[1,1.9],[3,1.9],[5,1.9]] ],
  // The cake picture for each tier, top first. w and h are the picture's own size in pixels.
  layersDesktop: [
    {src:'img/cake/cake-840.webp', w:1636, h:296},
    {src:'img/cake/cake-1080.webp', w:2091, h:301},
    {src:'img/cake/cake-1240.webp', w:2480, h:290}
  ],
  layersPhone: [
    {src:'img/cake/cake-196.webp', w:392, h:139},
    {src:'img/cake/cake-232.webp', w:464, h:145},
    {src:'img/cake/cake-303.webp', w:605, h:158},
    {src:'img/cake/cake-338.webp', w:669, h:158},
    {src:'img/cake/cake-374.webp', w:747, h:158}
  ],
  // Donation maths. The $38 card's own text is in index.html.
  gift: {amount:38, entries:950, bonus:570, entriesPerDollar:10, maxEntries:10000}
};
