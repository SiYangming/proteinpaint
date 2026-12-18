import {
  ordinal
} from "./chunk-ZZEAF6WQ.js";
import {
  cubehelix,
  cubehelixLong,
  rgb,
  rgbBasis
} from "./chunk-FDENPSA2.js";
import {
  __export
} from "./chunk-HS5PO5ZQ.js";

// ../node_modules/d3-scale-chromatic/dist/d3-scale-chromatic.mjs
function colors(specifier) {
  var n = specifier.length / 6 | 0, colors2 = new Array(n), i = 0;
  while (i < n) colors2[i] = "#" + specifier.slice(i * 6, ++i * 6);
  return colors2;
}
var category10 = colors("1f77b4ff7f0e2ca02cd627289467bd8c564be377c27f7f7fbcbd2217becf");
var Accent = colors("7fc97fbeaed4fdc086ffff99386cb0f0027fbf5b17666666");
var Dark2 = colors("1b9e77d95f027570b3e7298a66a61ee6ab02a6761d666666");
var observable10 = colors("4269d0efb118ff725c6cc5b03ca951ff8ab7a463f297bbf59c6b4e9498a0");
var Paired = colors("a6cee31f78b4b2df8a33a02cfb9a99e31a1cfdbf6fff7f00cab2d66a3d9affff99b15928");
var Pastel1 = colors("fbb4aeb3cde3ccebc5decbe4fed9a6ffffcce5d8bdfddaecf2f2f2");
var Pastel2 = colors("b3e2cdfdcdaccbd5e8f4cae4e6f5c9fff2aef1e2cccccccc");
var Set1 = colors("e41a1c377eb84daf4a984ea3ff7f00ffff33a65628f781bf999999");
var Set2 = colors("66c2a5fc8d628da0cbe78ac3a6d854ffd92fe5c494b3b3b3");
var Set3 = colors("8dd3c7ffffb3bebadafb807280b1d3fdb462b3de69fccde5d9d9d9bc80bdccebc5ffed6f");
var Tableau10 = colors("4e79a7f28e2ce1575976b7b259a14fedc949af7aa1ff9da79c755fbab0ab");
var ramp$1 = (scheme2) => rgbBasis(scheme2[scheme2.length - 1]);
var scheme$q = new Array(3).concat(
  "d8b365f5f5f55ab4ac",
  "a6611adfc27d80cdc1018571",
  "a6611adfc27df5f5f580cdc1018571",
  "8c510ad8b365f6e8c3c7eae55ab4ac01665e",
  "8c510ad8b365f6e8c3f5f5f5c7eae55ab4ac01665e",
  "8c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e",
  "8c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e",
  "5430058c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e003c30",
  "5430058c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e003c30"
).map(colors);
var BrBG = ramp$1(scheme$q);
var scheme$p = new Array(3).concat(
  "af8dc3f7f7f77fbf7b",
  "7b3294c2a5cfa6dba0008837",
  "7b3294c2a5cff7f7f7a6dba0008837",
  "762a83af8dc3e7d4e8d9f0d37fbf7b1b7837",
  "762a83af8dc3e7d4e8f7f7f7d9f0d37fbf7b1b7837",
  "762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b7837",
  "762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b7837",
  "40004b762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b783700441b",
  "40004b762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b783700441b"
).map(colors);
var PRGn = ramp$1(scheme$p);
var scheme$o = new Array(3).concat(
  "e9a3c9f7f7f7a1d76a",
  "d01c8bf1b6dab8e1864dac26",
  "d01c8bf1b6daf7f7f7b8e1864dac26",
  "c51b7de9a3c9fde0efe6f5d0a1d76a4d9221",
  "c51b7de9a3c9fde0eff7f7f7e6f5d0a1d76a4d9221",
  "c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221",
  "c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221",
  "8e0152c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221276419",
  "8e0152c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221276419"
).map(colors);
var PiYG = ramp$1(scheme$o);
var scheme$n = new Array(3).concat(
  "998ec3f7f7f7f1a340",
  "5e3c99b2abd2fdb863e66101",
  "5e3c99b2abd2f7f7f7fdb863e66101",
  "542788998ec3d8daebfee0b6f1a340b35806",
  "542788998ec3d8daebf7f7f7fee0b6f1a340b35806",
  "5427888073acb2abd2d8daebfee0b6fdb863e08214b35806",
  "5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b35806",
  "2d004b5427888073acb2abd2d8daebfee0b6fdb863e08214b358067f3b08",
  "2d004b5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b358067f3b08"
).map(colors);
var PuOr = ramp$1(scheme$n);
var scheme$m = new Array(3).concat(
  "ef8a62f7f7f767a9cf",
  "ca0020f4a58292c5de0571b0",
  "ca0020f4a582f7f7f792c5de0571b0",
  "b2182bef8a62fddbc7d1e5f067a9cf2166ac",
  "b2182bef8a62fddbc7f7f7f7d1e5f067a9cf2166ac",
  "b2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac",
  "b2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac",
  "67001fb2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac053061",
  "67001fb2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac053061"
).map(colors);
var RdBu = ramp$1(scheme$m);
var scheme$l = new Array(3).concat(
  "ef8a62ffffff999999",
  "ca0020f4a582bababa404040",
  "ca0020f4a582ffffffbababa404040",
  "b2182bef8a62fddbc7e0e0e09999994d4d4d",
  "b2182bef8a62fddbc7ffffffe0e0e09999994d4d4d",
  "b2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d",
  "b2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d",
  "67001fb2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d1a1a1a",
  "67001fb2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d1a1a1a"
).map(colors);
var RdGy = ramp$1(scheme$l);
var scheme$k = new Array(3).concat(
  "fc8d59ffffbf91bfdb",
  "d7191cfdae61abd9e92c7bb6",
  "d7191cfdae61ffffbfabd9e92c7bb6",
  "d73027fc8d59fee090e0f3f891bfdb4575b4",
  "d73027fc8d59fee090ffffbfe0f3f891bfdb4575b4",
  "d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4",
  "d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4",
  "a50026d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4313695",
  "a50026d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4313695"
).map(colors);
var RdYlBu = ramp$1(scheme$k);
var scheme$j = new Array(3).concat(
  "fc8d59ffffbf91cf60",
  "d7191cfdae61a6d96a1a9641",
  "d7191cfdae61ffffbfa6d96a1a9641",
  "d73027fc8d59fee08bd9ef8b91cf601a9850",
  "d73027fc8d59fee08bffffbfd9ef8b91cf601a9850",
  "d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850",
  "d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850",
  "a50026d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850006837",
  "a50026d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850006837"
).map(colors);
var RdYlGn = ramp$1(scheme$j);
var scheme$i = new Array(3).concat(
  "fc8d59ffffbf99d594",
  "d7191cfdae61abdda42b83ba",
  "d7191cfdae61ffffbfabdda42b83ba",
  "d53e4ffc8d59fee08be6f59899d5943288bd",
  "d53e4ffc8d59fee08bffffbfe6f59899d5943288bd",
  "d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd",
  "d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd",
  "9e0142d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd5e4fa2",
  "9e0142d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd5e4fa2"
).map(colors);
var Spectral = ramp$1(scheme$i);
var scheme$h = new Array(3).concat(
  "e5f5f999d8c92ca25f",
  "edf8fbb2e2e266c2a4238b45",
  "edf8fbb2e2e266c2a42ca25f006d2c",
  "edf8fbccece699d8c966c2a42ca25f006d2c",
  "edf8fbccece699d8c966c2a441ae76238b45005824",
  "f7fcfde5f5f9ccece699d8c966c2a441ae76238b45005824",
  "f7fcfde5f5f9ccece699d8c966c2a441ae76238b45006d2c00441b"
).map(colors);
var BuGn = ramp$1(scheme$h);
var scheme$g = new Array(3).concat(
  "e0ecf49ebcda8856a7",
  "edf8fbb3cde38c96c688419d",
  "edf8fbb3cde38c96c68856a7810f7c",
  "edf8fbbfd3e69ebcda8c96c68856a7810f7c",
  "edf8fbbfd3e69ebcda8c96c68c6bb188419d6e016b",
  "f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d6e016b",
  "f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d810f7c4d004b"
).map(colors);
var BuPu = ramp$1(scheme$g);
var scheme$f = new Array(3).concat(
  "e0f3dba8ddb543a2ca",
  "f0f9e8bae4bc7bccc42b8cbe",
  "f0f9e8bae4bc7bccc443a2ca0868ac",
  "f0f9e8ccebc5a8ddb57bccc443a2ca0868ac",
  "f0f9e8ccebc5a8ddb57bccc44eb3d32b8cbe08589e",
  "f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe08589e",
  "f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe0868ac084081"
).map(colors);
var GnBu = ramp$1(scheme$f);
var scheme$e = new Array(3).concat(
  "fee8c8fdbb84e34a33",
  "fef0d9fdcc8afc8d59d7301f",
  "fef0d9fdcc8afc8d59e34a33b30000",
  "fef0d9fdd49efdbb84fc8d59e34a33b30000",
  "fef0d9fdd49efdbb84fc8d59ef6548d7301f990000",
  "fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301f990000",
  "fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301fb300007f0000"
).map(colors);
var OrRd = ramp$1(scheme$e);
var scheme$d = new Array(3).concat(
  "ece2f0a6bddb1c9099",
  "f6eff7bdc9e167a9cf02818a",
  "f6eff7bdc9e167a9cf1c9099016c59",
  "f6eff7d0d1e6a6bddb67a9cf1c9099016c59",
  "f6eff7d0d1e6a6bddb67a9cf3690c002818a016450",
  "fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016450",
  "fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016c59014636"
).map(colors);
var PuBuGn = ramp$1(scheme$d);
var scheme$c = new Array(3).concat(
  "ece7f2a6bddb2b8cbe",
  "f1eef6bdc9e174a9cf0570b0",
  "f1eef6bdc9e174a9cf2b8cbe045a8d",
  "f1eef6d0d1e6a6bddb74a9cf2b8cbe045a8d",
  "f1eef6d0d1e6a6bddb74a9cf3690c00570b0034e7b",
  "fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0034e7b",
  "fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0045a8d023858"
).map(colors);
var PuBu = ramp$1(scheme$c);
var scheme$b = new Array(3).concat(
  "e7e1efc994c7dd1c77",
  "f1eef6d7b5d8df65b0ce1256",
  "f1eef6d7b5d8df65b0dd1c77980043",
  "f1eef6d4b9dac994c7df65b0dd1c77980043",
  "f1eef6d4b9dac994c7df65b0e7298ace125691003f",
  "f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125691003f",
  "f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125698004367001f"
).map(colors);
var PuRd = ramp$1(scheme$b);
var scheme$a = new Array(3).concat(
  "fde0ddfa9fb5c51b8a",
  "feebe2fbb4b9f768a1ae017e",
  "feebe2fbb4b9f768a1c51b8a7a0177",
  "feebe2fcc5c0fa9fb5f768a1c51b8a7a0177",
  "feebe2fcc5c0fa9fb5f768a1dd3497ae017e7a0177",
  "fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a0177",
  "fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a017749006a"
).map(colors);
var RdPu = ramp$1(scheme$a);
var scheme$9 = new Array(3).concat(
  "edf8b17fcdbb2c7fb8",
  "ffffcca1dab441b6c4225ea8",
  "ffffcca1dab441b6c42c7fb8253494",
  "ffffccc7e9b47fcdbb41b6c42c7fb8253494",
  "ffffccc7e9b47fcdbb41b6c41d91c0225ea80c2c84",
  "ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea80c2c84",
  "ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea8253494081d58"
).map(colors);
var YlGnBu = ramp$1(scheme$9);
var scheme$8 = new Array(3).concat(
  "f7fcb9addd8e31a354",
  "ffffccc2e69978c679238443",
  "ffffccc2e69978c67931a354006837",
  "ffffccd9f0a3addd8e78c67931a354006837",
  "ffffccd9f0a3addd8e78c67941ab5d238443005a32",
  "ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443005a32",
  "ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443006837004529"
).map(colors);
var YlGn = ramp$1(scheme$8);
var scheme$7 = new Array(3).concat(
  "fff7bcfec44fd95f0e",
  "ffffd4fed98efe9929cc4c02",
  "ffffd4fed98efe9929d95f0e993404",
  "ffffd4fee391fec44ffe9929d95f0e993404",
  "ffffd4fee391fec44ffe9929ec7014cc4c028c2d04",
  "ffffe5fff7bcfee391fec44ffe9929ec7014cc4c028c2d04",
  "ffffe5fff7bcfee391fec44ffe9929ec7014cc4c02993404662506"
).map(colors);
var YlOrBr = ramp$1(scheme$7);
var scheme$6 = new Array(3).concat(
  "ffeda0feb24cf03b20",
  "ffffb2fecc5cfd8d3ce31a1c",
  "ffffb2fecc5cfd8d3cf03b20bd0026",
  "ffffb2fed976feb24cfd8d3cf03b20bd0026",
  "ffffb2fed976feb24cfd8d3cfc4e2ae31a1cb10026",
  "ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cb10026",
  "ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cbd0026800026"
).map(colors);
var YlOrRd = ramp$1(scheme$6);
var scheme$5 = new Array(3).concat(
  "deebf79ecae13182bd",
  "eff3ffbdd7e76baed62171b5",
  "eff3ffbdd7e76baed63182bd08519c",
  "eff3ffc6dbef9ecae16baed63182bd08519c",
  "eff3ffc6dbef9ecae16baed64292c62171b5084594",
  "f7fbffdeebf7c6dbef9ecae16baed64292c62171b5084594",
  "f7fbffdeebf7c6dbef9ecae16baed64292c62171b508519c08306b"
).map(colors);
var Blues = ramp$1(scheme$5);
var scheme$4 = new Array(3).concat(
  "e5f5e0a1d99b31a354",
  "edf8e9bae4b374c476238b45",
  "edf8e9bae4b374c47631a354006d2c",
  "edf8e9c7e9c0a1d99b74c47631a354006d2c",
  "edf8e9c7e9c0a1d99b74c47641ab5d238b45005a32",
  "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45005a32",
  "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45006d2c00441b"
).map(colors);
var Greens = ramp$1(scheme$4);
var scheme$3 = new Array(3).concat(
  "f0f0f0bdbdbd636363",
  "f7f7f7cccccc969696525252",
  "f7f7f7cccccc969696636363252525",
  "f7f7f7d9d9d9bdbdbd969696636363252525",
  "f7f7f7d9d9d9bdbdbd969696737373525252252525",
  "fffffff0f0f0d9d9d9bdbdbd969696737373525252252525",
  "fffffff0f0f0d9d9d9bdbdbd969696737373525252252525000000"
).map(colors);
var Greys = ramp$1(scheme$3);
var scheme$2 = new Array(3).concat(
  "efedf5bcbddc756bb1",
  "f2f0f7cbc9e29e9ac86a51a3",
  "f2f0f7cbc9e29e9ac8756bb154278f",
  "f2f0f7dadaebbcbddc9e9ac8756bb154278f",
  "f2f0f7dadaebbcbddc9e9ac8807dba6a51a34a1486",
  "fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a34a1486",
  "fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a354278f3f007d"
).map(colors);
var Purples = ramp$1(scheme$2);
var scheme$1 = new Array(3).concat(
  "fee0d2fc9272de2d26",
  "fee5d9fcae91fb6a4acb181d",
  "fee5d9fcae91fb6a4ade2d26a50f15",
  "fee5d9fcbba1fc9272fb6a4ade2d26a50f15",
  "fee5d9fcbba1fc9272fb6a4aef3b2ccb181d99000d",
  "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181d99000d",
  "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181da50f1567000d"
).map(colors);
var Reds = ramp$1(scheme$1);
var scheme = new Array(3).concat(
  "fee6cefdae6be6550d",
  "feeddefdbe85fd8d3cd94701",
  "feeddefdbe85fd8d3ce6550da63603",
  "feeddefdd0a2fdae6bfd8d3ce6550da63603",
  "feeddefdd0a2fdae6bfd8d3cf16913d948018c2d04",
  "fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d948018c2d04",
  "fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d94801a636037f2704"
).map(colors);
var Oranges = ramp$1(scheme);
var cubehelix2 = cubehelixLong(cubehelix(300, 0.5, 0), cubehelix(-240, 0.5, 1));
var warm = cubehelixLong(cubehelix(-100, 0.75, 0.35), cubehelix(80, 1.5, 0.8));
var cool = cubehelixLong(cubehelix(260, 0.75, 0.35), cubehelix(80, 1.5, 0.8));
var c$1 = cubehelix();
function rainbow(t) {
  if (t < 0 || t > 1) t -= Math.floor(t);
  var ts = Math.abs(t - 0.5);
  c$1.h = 360 * t - 100;
  c$1.s = 1.5 - 1.5 * ts;
  c$1.l = 0.8 - 0.9 * ts;
  return c$1 + "";
}
var c = rgb();
var pi_1_3 = Math.PI / 3;
var pi_2_3 = Math.PI * 2 / 3;
function ramp(range) {
  var n = range.length;
  return function(t) {
    return range[Math.max(0, Math.min(n - 1, Math.floor(t * n)))];
  };
}
var viridis = ramp(colors("44015444025645045745055946075a46085c460a5d460b5e470d60470e6147106347116447136548146748166848176948186a481a6c481b6d481c6e481d6f481f70482071482173482374482475482576482677482878482979472a7a472c7a472d7b472e7c472f7d46307e46327e46337f463480453581453781453882443983443a83443b84433d84433e85423f854240864241864142874144874045884046883f47883f48893e49893e4a893e4c8a3d4d8a3d4e8a3c4f8a3c508b3b518b3b528b3a538b3a548c39558c39568c38588c38598c375a8c375b8d365c8d365d8d355e8d355f8d34608d34618d33628d33638d32648e32658e31668e31678e31688e30698e306a8e2f6b8e2f6c8e2e6d8e2e6e8e2e6f8e2d708e2d718e2c718e2c728e2c738e2b748e2b758e2a768e2a778e2a788e29798e297a8e297b8e287c8e287d8e277e8e277f8e27808e26818e26828e26828e25838e25848e25858e24868e24878e23888e23898e238a8d228b8d228c8d228d8d218e8d218f8d21908d21918c20928c20928c20938c1f948c1f958b1f968b1f978b1f988b1f998a1f9a8a1e9b8a1e9c891e9d891f9e891f9f881fa0881fa1881fa1871fa28720a38620a48621a58521a68522a78522a88423a98324aa8325ab8225ac8226ad8127ad8128ae8029af7f2ab07f2cb17e2db27d2eb37c2fb47c31b57b32b67a34b67935b77937b87838b9773aba763bbb753dbc743fbc7340bd7242be7144bf7046c06f48c16e4ac16d4cc26c4ec36b50c46a52c56954c56856c66758c7655ac8645cc8635ec96260ca6063cb5f65cb5e67cc5c69cd5b6ccd5a6ece5870cf5773d05675d05477d1537ad1517cd2507fd34e81d34d84d44b86d54989d5488bd6468ed64590d74393d74195d84098d83e9bd93c9dd93ba0da39a2da37a5db36a8db34aadc32addc30b0dd2fb2dd2db5de2bb8de29bade28bddf26c0df25c2df23c5e021c8e020cae11fcde11dd0e11cd2e21bd5e21ad8e219dae319dde318dfe318e2e418e5e419e7e419eae51aece51befe51cf1e51df4e61ef6e620f8e621fbe723fde725"));
var magma = ramp(colors("00000401000501010601010802010902020b02020d03030f03031204041405041606051806051a07061c08071e0907200a08220b09240c09260d0a290e0b2b100b2d110c2f120d31130d34140e36150e38160f3b180f3d19103f1a10421c10441d11471e114920114b21114e22115024125325125527125829115a2a115c2c115f2d11612f116331116533106734106936106b38106c390f6e3b0f703d0f713f0f72400f74420f75440f764510774710784910784a10794c117a4e117b4f127b51127c52137c54137d56147d57157e59157e5a167e5c167f5d177f5f187f601880621980641a80651a80671b80681c816a1c816b1d816d1d816e1e81701f81721f817320817521817621817822817922827b23827c23827e24828025828125818326818426818627818827818928818b29818c29818e2a81902a81912b81932b80942c80962c80982d80992d809b2e7f9c2e7f9e2f7fa02f7fa1307ea3307ea5317ea6317da8327daa337dab337cad347cae347bb0357bb2357bb3367ab5367ab73779b83779ba3878bc3978bd3977bf3a77c03a76c23b75c43c75c53c74c73d73c83e73ca3e72cc3f71cd4071cf4070d0416fd2426fd3436ed5446dd6456cd8456cd9466bdb476adc4869de4968df4a68e04c67e24d66e34e65e44f64e55064e75263e85362e95462ea5661eb5760ec5860ed5a5fee5b5eef5d5ef05f5ef1605df2625df2645cf3655cf4675cf4695cf56b5cf66c5cf66e5cf7705cf7725cf8745cf8765cf9785df9795df97b5dfa7d5efa7f5efa815ffb835ffb8560fb8761fc8961fc8a62fc8c63fc8e64fc9065fd9266fd9467fd9668fd9869fd9a6afd9b6bfe9d6cfe9f6dfea16efea36ffea571fea772fea973feaa74feac76feae77feb078feb27afeb47bfeb67cfeb77efeb97ffebb81febd82febf84fec185fec287fec488fec68afec88cfeca8dfecc8ffecd90fecf92fed194fed395fed597fed799fed89afdda9cfddc9efddea0fde0a1fde2a3fde3a5fde5a7fde7a9fde9aafdebacfcecaefceeb0fcf0b2fcf2b4fcf4b6fcf6b8fcf7b9fcf9bbfcfbbdfcfdbf"));
var inferno = ramp(colors("00000401000501010601010802010a02020c02020e03021004031204031405041706041907051b08051d09061f0a07220b07240c08260d08290e092b10092d110a30120a32140b34150b37160b39180c3c190c3e1b0c411c0c431e0c451f0c48210c4a230c4c240c4f260c51280b53290b552b0b572d0b592f0a5b310a5c320a5e340a5f3609613809623909633b09643d09653e0966400a67420a68440a68450a69470b6a490b6a4a0c6b4c0c6b4d0d6c4f0d6c510e6c520e6d540f6d550f6d57106e59106e5a116e5c126e5d126e5f136e61136e62146e64156e65156e67166e69166e6a176e6c186e6d186e6f196e71196e721a6e741a6e751b6e771c6d781c6d7a1d6d7c1d6d7d1e6d7f1e6c801f6c82206c84206b85216b87216b88226a8a226a8c23698d23698f24699025689225689326679526679727669827669a28659b29649d29649f2a63a02a63a22b62a32c61a52c60a62d60a82e5fa92e5eab2f5ead305dae305cb0315bb1325ab3325ab43359b63458b73557b93556ba3655bc3754bd3853bf3952c03a51c13a50c33b4fc43c4ec63d4dc73e4cc83f4bca404acb4149cc4248ce4347cf4446d04545d24644d34743d44842d54a41d74b3fd84c3ed94d3dda4e3cdb503bdd513ade5238df5337e05536e15635e25734e35933e45a31e55c30e65d2fe75e2ee8602de9612bea632aeb6429eb6628ec6726ed6925ee6a24ef6c23ef6e21f06f20f1711ff1731df2741cf3761bf37819f47918f57b17f57d15f67e14f68013f78212f78410f8850ff8870ef8890cf98b0bf98c0af98e09fa9008fa9207fa9407fb9606fb9706fb9906fb9b06fb9d07fc9f07fca108fca309fca50afca60cfca80dfcaa0ffcac11fcae12fcb014fcb216fcb418fbb61afbb81dfbba1ffbbc21fbbe23fac026fac228fac42afac62df9c72ff9c932f9cb35f8cd37f8cf3af7d13df7d340f6d543f6d746f5d949f5db4cf4dd4ff4df53f4e156f3e35af3e55df2e661f2e865f2ea69f1ec6df1ed71f1ef75f1f179f2f27df2f482f3f586f3f68af4f88ef5f992f6fa96f8fb9af9fc9dfafda1fcffa4"));
var plasma = ramp(colors("0d088710078813078916078a19068c1b068d1d068e20068f2206902406912605912805922a05932c05942e05952f059631059733059735049837049938049a3a049a3c049b3e049c3f049c41049d43039e44039e46039f48039f4903a04b03a14c02a14e02a25002a25102a35302a35502a45601a45801a45901a55b01a55c01a65e01a66001a66100a76300a76400a76600a76700a86900a86a00a86c00a86e00a86f00a87100a87201a87401a87501a87701a87801a87a02a87b02a87d03a87e03a88004a88104a78305a78405a78606a68707a68808a68a09a58b0aa58d0ba58e0ca48f0da4910ea3920fa39410a29511a19613a19814a099159f9a169f9c179e9d189d9e199da01a9ca11b9ba21d9aa31e9aa51f99a62098a72197a82296aa2395ab2494ac2694ad2793ae2892b02991b12a90b22b8fb32c8eb42e8db52f8cb6308bb7318ab83289ba3388bb3488bc3587bd3786be3885bf3984c03a83c13b82c23c81c33d80c43e7fc5407ec6417dc7427cc8437bc9447aca457acb4679cc4778cc4977cd4a76ce4b75cf4c74d04d73d14e72d24f71d35171d45270d5536fd5546ed6556dd7566cd8576bd9586ada5a6ada5b69db5c68dc5d67dd5e66de5f65de6164df6263e06363e16462e26561e26660e3685fe4695ee56a5de56b5de66c5ce76e5be76f5ae87059e97158e97257ea7457eb7556eb7655ec7754ed7953ed7a52ee7b51ef7c51ef7e50f07f4ff0804ef1814df1834cf2844bf3854bf3874af48849f48948f58b47f58c46f68d45f68f44f79044f79143f79342f89441f89540f9973ff9983ef99a3efa9b3dfa9c3cfa9e3bfb9f3afba139fba238fca338fca537fca636fca835fca934fdab33fdac33fdae32fdaf31fdb130fdb22ffdb42ffdb52efeb72dfeb82cfeba2cfebb2bfebd2afebe2afec029fdc229fdc328fdc527fdc627fdc827fdca26fdcb26fccd25fcce25fcd025fcd225fbd324fbd524fbd724fad824fada24f9dc24f9dd25f8df25f8e125f7e225f7e425f6e626f6e826f5e926f5eb27f4ed27f3ee27f3f027f2f227f1f426f1f525f0f724f0f921"));

// ../shared/types/dist/index.js
var DMR_SCAN_ELEMENT_TYPE = "dmr_scan";
var DEFAULT_MIN_CPGS = 5;
function clearsMinDeltaBeta(deltaBeta, minDeltaBeta) {
  return deltaBeta != null && Math.abs(deltaBeta) > (minDeltaBeta || 0);
}
var SINGLECELL_LR_PLOT_NAME = "ligandReceptor";
function isErrorResponse(response) {
  return "error" in response && "status" in response;
}
var CATEGORICAL = "categorical";
var CONDITION = "condition";
var DATE = "date";
var DNA_METHYLATION = "dnaMethylation";
var DTCNV = "dtcnv";
var DTFUSION = "dtfusion";
var DTITD = "dtitd";
var DTSNVINDEL = "dtsnvindel";
var DTSV = "dtsv";
var FLOAT = "float";
var GENE_VARIANT = "geneVariant";
var GENE_EXPRESSION = "geneExpression";
var ISOFORM_EXPRESSION = "isoformExpression";
var INTEGER = "integer";
var JUNCTION = "junction";
var LIGAND_RECEPTOR = "ligandReceptor";
var METABOLITE_INTENSITY = "metaboliteIntensity";
var MULTIVALUE = "multivalue";
var PROTEOME_ABUNDANCE = "proteomeAbundance";
var PROTEOME_DAP = "proteomeDAP";
var PSEUDOBULK = "pseudobulk";
var SAMPLELST = "samplelst";
var SINGLECELL_CELLTYPE = "singleCellCellType";
var SINGLECELL_GENE_EXPRESSION = "singleCellGeneExpression";
var SINGLECELL_NUMERIC_VALUE = "singleCellNumericValue";
var SNP = "snp";
var SNP_LIST = "snplst";
var SNP_LOCUS = "snplocus";
var SSGSEA = "ssGSEA";
var SURVIVAL = "survival";
var TERM_COLLECTION = "termCollection";
var COHORT = "cohort";
var TermTypes = {
  GENE_VARIANT,
  GENE_EXPRESSION,
  ISOFORM_EXPRESSION,
  SSGSEA,
  DNA_METHYLATION,
  CATEGORICAL,
  INTEGER,
  JUNCTION,
  LIGAND_RECEPTOR,
  FLOAT,
  SNP,
  SNP_LIST,
  SNP_LOCUS,
  CONDITION,
  SURVIVAL,
  SAMPLELST,
  METABOLITE_INTENSITY,
  PROTEOME_ABUNDANCE,
  PSEUDOBULK,
  SINGLECELL_CELLTYPE,
  SINGLECELL_GENE_EXPRESSION,
  SINGLECELL_NUMERIC_VALUE,
  MULTIVALUE,
  DATE,
  TERM_COLLECTION,
  COHORT,
  DTCNV,
  DTFUSION,
  DTITD,
  DTSNVINDEL,
  DTSV
};
var LRFeatureTypes = ["interaction", "pathway", "aggregate"];
var LRAggregateFeatures = ["count", "weight"];
var PseudobulkAssay = ["geneExpression"];

// ../shared/utils/dist/src/dmrColors.js
var HYPER_COLOR = "#e66101";
var HYPO_COLOR = "#5e81f4";
var STARBURST_COLORS = { same: "#d95f02", opposite: "#7570b3", below: "#bbb" };

// ../shared/utils/dist/src/common.js
var common_exports = {};
__export(common_exports, {
  CNVClasses: () => CNVClasses,
  IN_frame: () => IN_frame,
  JT_a3ss: () => JT_a3ss,
  JT_a5ss: () => JT_a5ss,
  JT_canonical: () => JT_canonical,
  JT_exonaltuse: () => JT_exonaltuse,
  JT_exonskip: () => JT_exonskip,
  JT_ir: () => JT_ir,
  JT_mxe: () => JT_mxe,
  JT_na: () => JT_na,
  JTypes: () => JTypes,
  OUT_frame: () => OUT_frame,
  SOterm2class: () => SOterm2class,
  TermTypeGroups: () => TermTypeGroups,
  alleleInGenotypeStr: () => alleleInGenotypeStr,
  applyOverrides: () => applyOverrides,
  basecolor: () => basecolor,
  basecompliment: () => basecompliment,
  bplen: () => bplen,
  class2SOterm: () => class2SOterm,
  codon: () => codon,
  codon_stop: () => codon_stop,
  colorScaleMap: () => colorScaleMap,
  contigNameNoChr: () => contigNameNoChr,
  contigNameNoChr2: () => contigNameNoChr2,
  custommdstktype: () => custommdstktype,
  default_text_color: () => default_text_color,
  defaultcolor: () => defaultcolor,
  dt2color: () => dt2color,
  dt2label: () => dt2label,
  dt2lesion: () => dt2lesion,
  dtTerms: () => dtTerms,
  dtcloss: () => dtcloss,
  dtcnv: () => dtcnv,
  dtdel: () => dtdel,
  dtdnamethylation: () => dtdnamethylation,
  dtfusionrna: () => dtfusionrna,
  dtgeneexpression: () => dtgeneexpression,
  dtitd: () => dtitd,
  dtloh: () => dtloh,
  dtmetaboliteintensity: () => dtmetaboliteintensity,
  dtnloss: () => dtnloss,
  dtproteomeabundance: () => dtproteomeabundance,
  dtsnvindel: () => dtsnvindel,
  dtssgsea: () => dtssgsea,
  dtsv: () => dtsv,
  exoncolor: () => exoncolor,
  fasta2gmframecheck: () => fasta2gmframecheck,
  germlinelegend: () => germlinelegend,
  getColorScheme: () => getColorScheme,
  getColors: () => getColors,
  getMax_byiqr: () => getMax_byiqr,
  gmmode: () => gmmode,
  invalidcoord: () => invalidcoord,
  isGermlineOrigin: () => isGermlineOrigin,
  junctionShareMeasure: () => junctionShareMeasure,
  kernelDensityEstimator: () => kernelDensityEstimator,
  kernelEpanechnikov: () => kernelEpanechnikov,
  mclass: () => mclass,
  mclasscloss: () => mclasscloss,
  mclasscnvAmp: () => mclasscnvAmp,
  mclasscnvHomozygousDel: () => mclasscnvHomozygousDel,
  mclasscnvgain: () => mclasscnvgain,
  mclasscnvloh: () => mclasscnvloh,
  mclasscnvloss: () => mclasscnvloss,
  mclassdel: () => mclassdel,
  mclassdeletion: () => mclassdeletion,
  mclassfusionrna: () => mclassfusionrna,
  mclassinsertion: () => mclassinsertion,
  mclassitd: () => mclassitd,
  mclassmnv: () => mclassmnv,
  mclassnloss: () => mclassnloss,
  mclassnoncoding: () => mclassnoncoding,
  mclassnonstandard: () => mclassnonstandard,
  mclasssnv: () => mclasssnv,
  mclasssv: () => mclasssv,
  mclasstester: () => mclasstester,
  mclassutr3: () => mclassutr3,
  mclassutr5: () => mclassutr5,
  mds3tkMclass: () => mds3tkMclass,
  mdsvcftype: () => mdsvcftype,
  morigin: () => morigin,
  morigingermline: () => morigingermline,
  morigingermlinenonpathogenic: () => morigingermlinenonpathogenic,
  morigingermlinepathogenic: () => morigingermlinepathogenic,
  moriginrelapse: () => moriginrelapse,
  moriginsomatic: () => moriginsomatic,
  mutationClasses: () => mutationClasses,
  not_annotated: () => not_annotated,
  nt2aa: () => nt2aa,
  optionToDt: () => optionToDt,
  plotColor: () => plotColor,
  proteinChangingMutations: () => proteinChangingMutations,
  proteinDomainColorScale: () => proteinDomainColorScale,
  reversecompliment: () => reversecompliment,
  schemeCategory2: () => schemeCategory2,
  schemeCategory20: () => schemeCategory20,
  spliceeventchangegmexon: () => spliceeventchangegmexon,
  string2exactCoord: () => string2exactCoord,
  string2pos: () => string2pos,
  synonymousMutations: () => synonymousMutations,
  tkt: () => tkt,
  truncatingMutations: () => truncatingMutations,
  validate_vcfinfofilter: () => validate_vcfinfofilter,
  validtkt: () => validtkt,
  vcfcopymclass: () => vcfcopymclass,
  vepinfo: () => vepinfo
});
var TermTypeGroups = class {
  static {
    this.DICTIONARY_VARIABLES = "Dictionary Variables";
  }
  static {
    this.DNA_METHYLATION = "DNA Methylation";
  }
  static {
    this.GENE_DEPENDENCY = "Gene Dependency";
  }
  static {
    this.GENE_EXPRESSION = "Gene Expression";
  }
  static {
    this.ISOFORM_EXPRESSION = "Isoform Expression";
  }
  static {
    this.LIGAND_RECEPTOR = "Cell-Cell Communication";
  }
  static {
    this.GSEA = "GSEA";
  }
  static {
    this.METABOLITE_INTENSITY = "Metabolite Intensity";
  }
  static {
    this.PROTEOME_ABUNDANCE = "Proteome Abundance";
  }
  static {
    this.MUTATION_CNV_FUSION = "Mutation/CNV/Fusion";
  }
  static {
    this.MUTATION_SIGNATURE = "Mutation Signature";
  }
  static {
    this.PROTEIN_EXPRESSION = "Protein Expression";
  }
  static {
    this.PSEUDOBULK = "Pseudobulk";
  }
  static {
    this.SINGLECELL_CELLTYPE = "Single-cell Cell Type";
  }
  static {
    this.SINGLECELL_GENE_EXPRESSION = "Single-cell Gene Expression";
  }
  static {
    this.SINGLECELL_NUMERIC_VALUE = "Single-cell Numeric Value";
  }
  static {
    this.SNP = "SNP Genotype";
  }
  static {
    this.SNP_LIST = "SNP List";
  }
  static {
    this.SNP_LOCUS = "SNP Locus";
  }
  static {
    this.SPLICE_JUNCTION = "Splice Junction";
  }
  static {
    this.SSGSEA = "Geneset Expression";
  }
  static {
    this.TERM_COLLECTION = "Term Collection";
  }
  static {
    this.VARIANT_GENOTYPE = "Variant Genotype";
  }
  static {
    this.COHORT = "Cohort";
  }
};
Object.freeze(TermTypeGroups);
var defaultcolor = rgb("#8AB1D4").darker();
var default_text_color = rgb("#aaa").darker().darker();
var exoncolor = "#4F8053";
var plotColor = "#ce768e";
var IN_frame = true;
var OUT_frame = false;
var dtsnvindel = 1;
var dtfusionrna = 2;
var dtgeneexpression = 3;
var dtcnv = 4;
var dtsv = 5;
var dtitd = 6;
var dtdel = 7;
var dtnloss = 8;
var dtcloss = 9;
var dtloh = 10;
var dtmetaboliteintensity = 11;
var dtssgsea = 12;
var dtdnamethylation = 13;
var dtproteomeabundance = 14;
var dt2label = {
  [dtsnvindel]: "SNV/indel",
  [dtfusionrna]: "Fusion RNA",
  [dtcnv]: "CNV",
  [dtsv]: "SV",
  [dtitd]: "ITD",
  [dtdel]: "Deletion",
  [dtnloss]: "N-loss",
  [dtcloss]: "C-loss",
  [dtloh]: "LOH",
  [dtgeneexpression]: "Gene Expression",
  [dtmetaboliteintensity]: "Metabolite Intensity",
  [dtproteomeabundance]: "Proteome Abundance"
};
var dt2lesion = {
  [dtsnvindel]: {
    uilabel: "SNV/INDEL (Mutation)",
    lesionTypes: [{ name: "Mutation", lesionType: "mutation", color: "#44AA44" }]
  },
  [dtcnv]: {
    uilabel: "CNV (Copy Number Variation)",
    lesionTypes: [
      { name: "Loss", lesionType: "loss", color: "#4444FF" },
      { name: "Gain", lesionType: "gain", color: "#FF4444" }
    ]
  },
  [dtsv]: {
    uilabel: "SV (Structural Variation)",
    lesionTypes: [{ name: "SV", lesionType: "sv", color: "#9932CC" }]
  },
  [dtfusionrna]: {
    uilabel: "Fusion (RNA Fusion)",
    lesionTypes: [{ name: "Fusion", lesionType: "fusion", color: "#FFA500" }]
  },
  [dtitd]: {
    uilabel: "ITD (Internal Tandem Duplication)",
    lesionTypes: [{ name: "ITD", lesionType: "itd", color: "#ff70ff" }]
  }
};
var optionToDt = {
  snvindelOptions: dtsnvindel,
  cnvOptions: dtcnv,
  fusionOptions: dtfusionrna,
  svOptions: dtsv,
  itdOptions: dtitd
};
var mclass = {
  M: {
    label: "MISSENSE",
    color: "#3987CC",
    dt: dtsnvindel,
    desc: "A sequence variant, that changes one or more bases, resulting in a different amino acid sequence but where the length is preserved",
    key: "M"
  },
  E: { label: "EXON", color: "#bcbd22", dt: dtsnvindel, desc: "A variant in the exon of a non-coding RNA.", key: "E" },
  F: {
    label: "FRAMESHIFT",
    color: "rgb(200, 61, 61)",
    dt: dtsnvindel,
    desc: "A sequence variant which causes a disruption of the translational reading frame, because the number of nucleotides inserted or deleted is not a multiple of three",
    key: "F"
  },
  N: {
    label: "NONSENSE",
    color: "#ff7f0e",
    dt: dtsnvindel,
    desc: "A sequence variant whereby at least one base of a codon is changed, resulting in a premature stop codon, leading to a shortened transcript",
    key: "N"
  },
  S: {
    label: "SILENT",
    color: "#2ca02c",
    dt: dtsnvindel,
    desc: "A sequence variant where there is no resulting change to the encoded amino acid",
    key: "S"
  },
  D: {
    label: "PROTEINDEL",
    color: "rgb(100, 100, 100)",
    dt: dtsnvindel,
    desc: "An inframe non synonymous variant that deletes bases from the coding sequence",
    key: "D"
  },
  I: {
    label: "PROTEININS",
    color: "#8c564b",
    dt: dtsnvindel,
    desc: "An inframe non synonymous variant that inserts bases into in the coding sequence",
    key: "I"
  },
  ProteinAltering: {
    label: "PROTEINALTERING",
    color: "#5a0034",
    dt: dtsnvindel,
    desc: "An inframe complex change to the coding sequence",
    key: "ProteinAltering"
  },
  P: {
    label: "SPLICE_REGION",
    color: "#9467bd",
    dt: dtsnvindel,
    desc: "A sequence variant in which a change has occurred within the region of the splice site, either within 1-3 bases of the exon or 3-8 bases of the intron",
    key: "P"
  },
  L: {
    label: "SPLICE",
    color: "#6633FF",
    dt: dtsnvindel,
    desc: "A variant near an exon edge that may affect splicing functionality",
    key: "L"
  },
  Intron: { label: "INTRON", color: "#656565", dt: dtsnvindel, desc: "An intronic variant.", key: "Intron" },
  StopLost: {
    label: "Stop lost",
    color: "#ff7f0e",
    dt: dtsnvindel,
    desc: "A sequence variant where at least one base of the terminator codon (stop) is changed, resulting in an elongated transcript",
    key: "StopLost"
  },
  StartLost: {
    label: "Start lost",
    color: "#ff7f0e",
    dt: dtsnvindel,
    desc: "A codon variant that changes at least one base of the canonical start codon",
    key: "StartLost"
  },
  // quick fix!! for showing genes that are not tested in samples (e.g. gene panels) in the heatmap
  Blank: { label: "Not tested", color: "#fff", dt: dtsnvindel, desc: "This gene is not tested.", key: "Blank" },
  WT: { label: "Wildtype", color: "#D3D3D3", dt: dtsnvindel, desc: "Wildtype", key: "WT" }
};
var mclassitd = "ITD";
mclass[mclassitd] = {
  label: "ITD",
  color: "#ff70ff",
  dt: dtitd,
  desc: "In-frame internal tandem duplication",
  key: mclassitd
};
var mclassdel = "DEL";
mclass[mclassdel] = {
  label: "DELETION, intragenic",
  color: "#858585",
  dt: dtdel,
  desc: "Intragenic deletion",
  key: mclassdel
};
var mclassnloss = "NLOSS";
mclass[mclassnloss] = {
  label: "N-terminus loss",
  color: "#545454",
  dt: dtnloss,
  desc: "N-terminus loss due to translocation",
  key: mclassnloss
};
var mclasscloss = "CLOSS";
mclass[mclasscloss] = {
  label: "C-terminus loss",
  color: "#545454",
  dt: dtcloss,
  desc: "C-terminus loss due to translocation",
  key: mclasscloss
};
var mclassutr3 = "Utr3";
mclass[mclassutr3] = {
  label: "UTR_3",
  color: "#998199",
  dt: dtsnvindel,
  desc: "A variant in the 3' untranslated region",
  key: mclassutr3
};
var mclassutr5 = "Utr5";
mclass[mclassutr5] = {
  label: "UTR_5",
  color: "#819981",
  dt: dtsnvindel,
  desc: "A variant in the 5' untranslated region",
  key: mclassutr5
};
var mclassnonstandard = "X";
mclass[mclassnonstandard] = {
  label: "NONSTANDARD",
  color: "black",
  dt: dtsnvindel,
  desc: "A mutation class that either does not match our notation, or is unspecified",
  key: mclassnonstandard
};
var mclassnoncoding = "noncoding";
mclass[mclassnoncoding] = {
  label: "NONCODING",
  color: "black",
  dt: dtsnvindel,
  desc: "Noncoding mutation",
  key: mclassnoncoding
};
var SOterms = [
  //transcript_ablation // not supported: 1) rare in maf/vcf, seen where an indel spans a short transcript; vepinfo() gives it the nonstandard class 2) should be represented as cnv deletion but not the legacy unused value "dtdel"; if needed can reenable
  ["splice_acceptor_variant", "L"],
  ["splice_donor_variant", "L"],
  ["stop_gained", "N"],
  ["frameshift_variant", "F"],
  ["stop_lost", "StopLost"],
  ["start_lost", "StartLost"],
  //transcript_amplification // not supported, should be represented by cnv instead
  ["feature_elongation", mclassnoncoding],
  ["feature_truncation", mclassnoncoding],
  ["inframe_insertion", "I"],
  ["inframe_deletion", "D"],
  ["missense_variant", "M"],
  ["protein_altering_variant", "ProteinAltering"],
  ["splice_donor_5th_base_variant", "P"],
  ["splice_region_variant", "P"],
  ["splice_donor_region_variant", "P"],
  ["splice_polypyrimidine_tract_variant", "P"],
  ["incomplete_terminal_codon_variant", "N"],
  ["start_retained_variant", "S"],
  ["stop_retained_variant", "S"],
  ["synonymous_variant", "S"],
  ["coding_sequence_variant", "E"],
  ["mature_miRNA_variant", "E"],
  ["5_prime_UTR_variant", mclassutr5],
  ["3_prime_UTR_variant", mclassutr3],
  ["non_coding_transcript_exon_variant", "E"],
  ["intron_variant", "Intron"],
  ["NMD_transcript_variant", "F"],
  ["non_coding_transcript_variant", "E"],
  ["coding_transcript_variant", "E"],
  ["upstream_gene_variant", mclassnoncoding],
  ["downstream_gene_variant", mclassnoncoding],
  ["TFBS_ablation", mclassnoncoding],
  ["TFBS_amplification", mclassnoncoding],
  ["TF_binding_site_variant", mclassnoncoding],
  ["regulatory_region_ablation", mclassnoncoding],
  ["regulatory_region_amplification", mclassnoncoding],
  ["regulatory_region_variant", mclassnoncoding],
  ["intergenic_variant", mclassnoncoding],
  ["sequence_variant", mclassnonstandard]
];
var class2SOterm = /* @__PURE__ */ new Map();
for (const [csq, cls] of SOterms) {
  if (!class2SOterm.has(cls)) class2SOterm.set(cls, []);
  class2SOterm.get(cls).push(csq);
}
var SOterm2class = /* @__PURE__ */ new Map();
for (const [csq, cls] of SOterms) {
  SOterm2class.set(csq, cls);
}
function mclasstester(s) {
  switch (s.toLowerCase()) {
    case "missense_mutation":
      return "M";
    case "nonsense_mutation":
      return "N";
    case "splice_site":
      return "L";
    case "splice_region":
      return "P";
    case "rna":
      return mclassnoncoding;
    case "frame_shift_del":
      return "F";
    case "frame_shift_ins":
      return "F";
    case "in_frame_del":
      return "D";
    case "in_frame_ins":
      return "I";
    case "protein_altering_variant":
      return "ProteinAltering";
    case "translation_start_site":
      return mclassnonstandard;
    case "nonstop_mutation":
      return "N";
    case "3'utr":
      return mclassutr3;
    case "3'flank":
      return mclassnoncoding;
    case "5'utr":
      return mclassutr5;
    case "5'flank":
      return mclassnoncoding;
    case "silent":
      return "S";
    case "blank":
      return "Blank";
    default:
      return null;
  }
}
var mclassfusionrna = "Fuserna";
mclass[mclassfusionrna] = {
  label: "Fusion transcript",
  color: "#545454",
  dt: dtfusionrna,
  desc: `Marks the break points leading to fusion transcripts.<br><span style="font-size:150%">&#9680;</span> - 3' end of the break point is fused to the 5' end of another break point in a different gene.<br><span style="font-size:150%">&#9681;</span> - 5' end of the break point is fused to the 3' end of another break point in a different gene.`,
  key: mclassfusionrna
};
var mclasssv = "SV";
mclass[mclasssv] = {
  label: "Structural variation",
  color: "#858585",
  dt: dtsv,
  desc: `<span style="font-size:150%">&#9680;</span> - 3' end of the break point is fused to the 5' end of another break point in a different gene.<br><span style="font-size:150%">&#9681;</span> - 5' end of the break point is fused to the 3' end of another break point in a different gene.`,
  key: mclasssv
};
var mclasscnvgain = "CNV_amp";
mclass[mclasscnvgain] = {
  label: "Copy number gain",
  // TODO change to 'Gain'
  color: "#e9a3c9",
  dt: dtcnv,
  desc: "Copy number gain",
  key: mclasscnvgain
};
var mclasscnvloss = "CNV_loss";
mclass[mclasscnvloss] = {
  label: "Copy number loss",
  color: "#a1d76a",
  dt: dtcnv,
  desc: "Copy number loss",
  key: mclasscnvloss
};
var mclasscnvAmp = "CNV_amplification";
mclass[mclasscnvAmp] = {
  label: "Copy number amplification",
  color: "#ff0000",
  dt: dtcnv,
  desc: "Copy number amplification",
  key: mclasscnvAmp
};
var mclasscnvHomozygousDel = "CNV_homozygous_deletion";
mclass[mclasscnvHomozygousDel] = {
  label: "Copy number homozygous deletion",
  color: "#0000ff",
  dt: dtcnv,
  desc: "Copy number homozygous deletion",
  key: mclasscnvHomozygousDel
};
var mclasscnvloh = "CNV_loh";
mclass[mclasscnvloh] = { label: "LOH", color: "#12EDFC", dt: dtcnv, desc: "Loss of heterozygosity", key: mclasscnvloh };
var mclasssnv = "snv";
mclass[mclasssnv] = {
  label: "SNV",
  color: "#92a2d4",
  dt: dtsnvindel,
  desc: "Single nucleotide variation",
  key: mclasssnv
};
var mclassmnv = "mnv";
mclass[mclassmnv] = {
  label: "MNV",
  color: "#92a2d4",
  dt: dtsnvindel,
  desc: "Multiple nucleotide variation",
  key: mclassmnv
};
var mclassinsertion = "insertion";
mclass[mclassinsertion] = {
  label: "Sequence insertion",
  color: "#bd8e91",
  dt: dtsnvindel,
  desc: "Sequence insertion",
  key: mclassinsertion
};
var mclassdeletion = "deletion";
mclass[mclassdeletion] = {
  label: "Sequence deletion",
  color: "#b5a174",
  dt: dtsnvindel,
  desc: "Sequence deletion",
  key: mclassdeletion
};
function mds3tkMclass(k) {
  if (k == dtcnv) {
    return {
      color: "#858585",
      label: "CNV",
      desc: "Copy number variation"
    };
  }
  return mclass[k];
}
var dt2color = {
  [dtsnvindel]: mclass.M.color
  // general color for snvindel irrespective of class (when class is not available)
  // add new dt as needed
};
function applyOverrides(overrides = {}) {
  if (overrides.mclass) {
    for (const key in overrides.mclass) {
      if (!mclass[key]) mclass[key] = {};
      for (const subkey in overrides.mclass[key]) {
        mclass[key][subkey] = overrides.mclass[key][subkey];
      }
    }
  }
}
var vepinfo = function(s) {
  const l = s.toLowerCase().split(",");
  let rank = 1;
  if (l.indexOf("transcript_ablation") != -1) {
    return [dtsnvindel, mclassnonstandard, rank];
  }
  rank++;
  if (l.indexOf("splice_acceptor_variant") != -1) return [dtsnvindel, "L", rank];
  rank++;
  if (l.indexOf("splice_donor_variant") != -1) return [dtsnvindel, "L", rank];
  rank++;
  if (l.indexOf("stop_gained") != -1) return [dtsnvindel, "N", rank];
  rank++;
  if (l.indexOf("frameshift_variant") != -1) return [dtsnvindel, "F", rank];
  rank++;
  if (l.indexOf("stop_lost") != -1) return [dtsnvindel, "N", rank];
  rank++;
  if (l.indexOf("start_lost") != -1) return [dtsnvindel, "N", rank];
  rank++;
  if (l.indexOf("transcript_amplification") != -1) {
    return [dtsnvindel, mclassnonstandard, rank];
  }
  rank++;
  if (l.indexOf("inframe_insertion") != -1 || l.indexOf("conservative_inframe_insertion") != -1 || l.indexOf("disruptive_inframe_insertion") != -1)
    return [dtsnvindel, "I", rank];
  rank++;
  if (l.indexOf("inframe_deletion") != -1 || l.indexOf("conservative_inframe_deletion") != -1 || l.indexOf("disruptive_inframe_deletion") != -1)
    return [dtsnvindel, "D", rank];
  rank++;
  if (l.indexOf("missense_variant") != -1) return [dtsnvindel, "M", rank];
  rank++;
  if (l.indexOf("protein_altering_variant") != -1) return [dtsnvindel, "ProteinAltering", rank];
  rank++;
  if (l.indexOf("splice_region_variant") != -1) return [dtsnvindel, "P", rank];
  rank++;
  if (l.indexOf("incomplete_terminal_codon_variant") != -1) return [dtsnvindel, "N", rank];
  rank++;
  if (l.indexOf("stop_retained_variant") != -1) return [dtsnvindel, "S", rank];
  rank++;
  if (l.indexOf("synonymous_variant") != -1) return [dtsnvindel, "S", rank];
  rank++;
  if (l.indexOf("coding_sequence_variant") != -1) return [dtsnvindel, mclassnonstandard, rank];
  rank++;
  if (l.indexOf("mature_mirna_variant") != -1) return [dtsnvindel, "E", rank];
  rank++;
  if (l.indexOf("5_prime_utr_variant") != -1) return [dtsnvindel, mclassutr5, rank];
  rank++;
  if (l.indexOf("3_prime_utr_variant") != -1) return [dtsnvindel, mclassutr3, rank];
  rank++;
  if (l.indexOf("non_coding_transcript_exon_variant") != -1) return [dtsnvindel, "E", rank];
  rank++;
  if (l.indexOf("intron_variant") != -1) return [dtsnvindel, "Intron", rank];
  rank++;
  if (l.indexOf("nmd_transcript_variant") != -1) return [dtsnvindel, "S", rank];
  rank++;
  if (l.indexOf("non_coding_transcript_variant") != -1) return [dtsnvindel, "E", rank];
  rank++;
  if (l.indexOf("upstream_gene_variant") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  if (l.indexOf("downstream_gene_variant") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  if (l.indexOf("tfbs_ablation") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  if (l.indexOf("tfbs_amplification") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  if (l.indexOf("tf_binding_site_variant") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  if (l.indexOf("regulatory_region_ablation") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  if (l.indexOf("regulatory_region_amplification") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  if (l.indexOf("feature_elongation") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  if (l.indexOf("regulatory_region_variant") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  if (l.indexOf("feature_truncation") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  if (l.indexOf("intergenic_variant") != -1) return [dtsnvindel, mclassnoncoding, rank];
  rank++;
  return [dtsnvindel, mclassnonstandard, rank];
};
var germlinelegend = '<circle cx="7" cy="12" r="7" fill="#b1b1b1"></circle><path d="M6.735557395310443e-16,-11A11,11 0 0,1 11,0L9,0A9,9 0 0,0 5.51091059616309e-16,-9Z" transform="translate(7,12)" fill="#858585" stroke="none"></path>';
var morigin = {};
var moriginsomatic = "S";
morigin[moriginsomatic] = {
  label: "Somatic",
  desc: "A variant found only in a tumor sample. The proportion is indicated by lack of any arc.",
  legend: '<circle cx="7" cy="12" r="7" fill="#b1b1b1"></circle>',
  order: 1
};
var morigingermline = "G";
morigin[morigingermline] = {
  label: "Germline",
  desc: "A constitutional variant found in a normal sample. The proportion is indicated by the span of the solid arc within the whole circle.",
  legend: germlinelegend,
  order: 2
};
morigin.germline = morigin[morigingermline];
morigin.somatic = morigin[moriginsomatic];
var moriginrelapse = "R";
morigin[moriginrelapse] = {
  label: "Relapse",
  desc: "A somatic variant found only in a relapse sample. The proportion is indicated by the span of the hollow arc within the whole circle.",
  legend: '<circle cx="7" cy="12" r="7" fill="#b1b1b1"></circle><path d="M6.735557395310443e-16,-11A11,11 0 0,1 11,0L9,0A9,9 0 0,0 5.51091059616309e-16,-9Z" transform="translate(7,12)" fill="none" stroke="#858585"></path>'
};
var morigingermlinepathogenic = "GP";
morigin[morigingermlinepathogenic] = {
  label: "Germline pathogenic",
  desc: "A constitutional variant with pathogenic allele.",
  legend: germlinelegend
};
var morigingermlinenonpathogenic = "GNP";
morigin[morigingermlinenonpathogenic] = {
  label: "Germline non-pathogenic",
  desc: "A constitutional variant with non-pathogenic allele.",
  legend: germlinelegend,
  hidden: true
};
var germlineOrigins = /* @__PURE__ */ new Set([
  "g",
  "germline",
  "gp",
  "germline pathogenic",
  "gnp",
  "germline nonpathogenic",
  "germline non-pathogenic"
]);
function isGermlineOrigin(origin) {
  return typeof origin == "string" && germlineOrigins.has(origin.trim().toLowerCase());
}
var tkt = {
  usegm: "usegm",
  ds: "dataset",
  bigwig: "bigwig",
  bigwigstranded: "bigwigstranded",
  junction: "junction",
  mdsjunction: "mdsjunction",
  mdssvcnv: "mdssvcnv",
  // replaced by mds3
  mdsexpressionrank: "mdsexpressionrank",
  mdsvcf: "mdsvcf",
  // for snv/indels, currently vcf, may include MAF
  //mdsgeneral:'mdsgeneral', // replaces mdssvcnv   ****** not ready yet
  bedj: "bedj",
  pgv: "profilegenevalue",
  bampile: "bampile",
  hicstraw: "hicstraw",
  expressionrank: "expressionrank",
  aicheck: "aicheck",
  mds3: "mds3",
  //
  bam: "bam",
  ld: "ld",
  j2: "j2",
  // mds3 cohort junction
  dnameth: "dnameth"
  // per-sample CpG methylation heatmap
};
function validtkt(what) {
  for (const k in tkt) {
    if (what == tkt[k]) {
      return true;
    }
  }
  return false;
}
var mdsvcftype = {
  vcf: "vcf"
};
var custommdstktype = {
  vcf: "vcf",
  svcnvitd: "svcnvitd",
  geneexpression: "geneexpression"
};
var codon = {
  GCT: "A",
  GCC: "A",
  GCA: "A",
  GCG: "A",
  CGT: "R",
  CGC: "R",
  CGA: "R",
  CGG: "R",
  AGA: "R",
  AGG: "R",
  AAT: "N",
  AAC: "N",
  GAT: "D",
  GAC: "D",
  TGT: "C",
  TGC: "C",
  CAA: "Q",
  CAG: "Q",
  GAA: "E",
  GAG: "E",
  GGT: "G",
  GGC: "G",
  GGA: "G",
  GGG: "G",
  CAT: "H",
  CAC: "H",
  ATT: "I",
  ATC: "I",
  ATA: "I",
  TTA: "L",
  TTG: "L",
  CTT: "L",
  CTC: "L",
  CTA: "L",
  CTG: "L",
  AAA: "K",
  AAG: "K",
  ATG: "M",
  TTT: "F",
  TTC: "F",
  CCT: "P",
  CCC: "P",
  CCA: "P",
  CCG: "P",
  TCT: "S",
  TCC: "S",
  TCA: "S",
  TCG: "S",
  AGT: "S",
  AGC: "S",
  ACT: "T",
  ACC: "T",
  ACA: "T",
  ACG: "T",
  TGG: "W",
  TAT: "Y",
  TAC: "Y",
  GTT: "V",
  GTC: "V",
  GTA: "V",
  GTG: "V"
};
var codon_stop = "*";
function nt2aa(gm) {
  if (!gm.genomicseq) return void 0;
  const enlst = [];
  if (gm.coding) {
    for (const e of gm.coding.values()) {
      const s = gm.genomicseq.substr(e[0] - gm.start, e[1] - e[0]);
      if (gm.strand == "-") {
        enlst.push(reversecompliment(s));
      } else {
        enlst.push(s);
      }
    }
  }
  const nt = enlst.join("");
  const pep = [];
  const startntidx = gm.startCodonFrame ? 3 - gm.startCodonFrame : 0;
  for (let i = startntidx; i < nt.length; i += 3) {
    const a = codon[nt.substr(i, 3)];
    pep.push(a || codon_stop);
  }
  gm.cdseq = nt;
  return pep.join("");
}
function bplen(len, isfile) {
  if (len >= 1e9) return (len / 1e9).toFixed(1) + " Gb";
  if (len >= 1e7) return Math.ceil(len / 1e6) + " Mb";
  if (len >= 1e6) return (len / 1e6).toFixed(1) + " Mb";
  if (len >= 1e4) return Math.ceil(len / 1e3) + " Kb";
  if (len >= 1e3) return (len / 1e3).toFixed(1) + " Kb";
  return len + (isfile ? "bytes" : " bp");
}
var basecolor = {
  A: "#ca0020",
  T: "#f4a582",
  C: "#92c5de",
  G: "#0571b0"
};
function basecompliment(nt) {
  switch (nt) {
    case "A":
      return "T";
    case "T":
      return "A";
    case "C":
      return "G";
    case "G":
      return "C";
    case "a":
      return "t";
    case "t":
      return "a";
    case "c":
      return "g";
    case "g":
      return "c";
    default:
      return nt;
  }
}
function reversecompliment(s) {
  const tmp = [];
  for (let i = s.length - 1; i >= 0; i--) {
    tmp.push(basecompliment(s[i]));
  }
  return tmp.join("");
}
function spliceeventchangegmexon(gm, evt) {
  const gm2 = {
    chr: gm.chr,
    start: gm.start,
    stop: gm.stop,
    strand: gm.strand,
    coding: []
  };
  if (evt.isskipexon || evt.isaltexon) {
    for (let i = 0; i < gm.exon.length; i++) {
      const codingstart = Math.max(gm.codingstart, gm.exon[i][0]);
      const codingstop = Math.min(gm.codingstop, gm.exon[i][1]);
      if (codingstart > codingstop) {
        continue;
      }
      if (evt.skippedexon.indexOf(i) == -1) {
        gm2.coding.push([codingstart, codingstop]);
      } else {
      }
    }
  } else if (evt.a5ss || evt.a3ss) {
    const exons = gm.exon.map((e) => [e[0], e[1]]);
    const forward = gm.strand == "+";
    if (evt.a5ss) {
      if (forward) {
        exons[evt.exon5idx][1] = evt.junctionB.start;
      } else {
        exons[evt.exon5idx + 1][0] = evt.junctionB.stop;
      }
    } else {
      if (forward) {
        exons[evt.exon5idx + 1][0] = evt.junctionB.stop;
      } else {
        exons[evt.exon5idx][1] = evt.junctionB.start;
      }
    }
    for (const e of exons) {
      const codingstart = Math.max(gm.codingstart, e[0]);
      const codingstop = Math.min(gm.codingstop, e[1]);
      if (codingstart > codingstop) {
        continue;
      }
      gm2.coding.push([codingstart, codingstop]);
    }
  }
  return gm2;
}
function fasta2gmframecheck(gm, str) {
  const lines = str.split("\n");
  lines.shift();
  gm.genomicseq = lines.join("").toUpperCase();
  const aaseq = nt2aa(gm);
  if (!aaseq) return OUT_frame;
  let thisframe = OUT_frame;
  const stopcodonidx = aaseq.indexOf(codon_stop);
  if (stopcodonidx == aaseq.length - 1) {
    thisframe = IN_frame;
  }
  return thisframe;
}
function validate_vcfinfofilter(obj) {
  if (!obj.lst) return ".lst missing";
  if (!Array.isArray(obj.lst)) return "input is not an array";
  for (const set of obj.lst) {
    if (!set.name) return "name missing from a set of .vcfinfofilter.lst";
    if (set.autocategory || set.categories) {
      if (!set.autocategory) {
        for (const k in set.categories) {
          const v = set.categories[k];
          if (!set.autocolor && !v.color)
            return ".color missing for class " + k + " from .categories of set " + set.name;
          if (!v.label) {
            v.label = k;
          }
        }
      }
      if (set.categoryhidden) {
        for (const k in set.categoryhidden) {
          if (!set.categories[k]) return "unknown hidden-by-default category " + k + " from set " + set.name;
        }
      } else {
        set.categoryhidden = {};
      }
    } else if (set.numericfilter) {
      const lst = [];
      for (const v of set.numericfilter) {
        if (typeof v == "number") {
          lst.push({ side: "<", value: v });
        } else {
          lst.push({
            side: v.side || "<",
            value: v.value
          });
        }
      }
      set.numericfilter = lst;
    }
    if (set.altalleleinfo) {
      if (!set.altalleleinfo.key) {
        return ".key missing from .altalleleinfo from set " + set.name;
      }
    } else if (set.locusinfo) {
      if (!set.locusinfo.key) {
        return ".key missing from .locusinfo from set " + set.name;
      }
    } else {
      return "neither .altalleleinfo or .locusinfo is available from set " + set.name;
    }
  }
}
function contigNameNoChr(genome, chrlst) {
  for (const n in genome.majorchr) {
    if (chrlst.indexOf(n.replace("chr", "")) != -1) {
      return true;
    }
  }
  if (genome.minorchr) {
    for (const n in genome.minorchr) {
      if (chrlst.indexOf(n.replace("chr", "")) != -1) {
        return true;
      }
    }
  }
  return false;
}
function contigNameNoChr2(genome, chrlst) {
  let nochrcount = 0, haschrcount = 0;
  for (const n in genome.majorchr) {
    if (chrlst.includes(n)) {
      haschrcount++;
    } else if (chrlst.includes(n.replace("chr", ""))) {
      nochrcount++;
    }
  }
  if (genome.minorchr) {
    for (const n in genome.minorchr) {
      if (chrlst.includes(n)) {
        haschrcount++;
      } else if (chrlst.includes(n.replace("chr", ""))) {
        nochrcount++;
      }
    }
  }
  return [nochrcount, haschrcount];
}
function getMax_byiqr(lst, novaluemax) {
  if (lst.length == 0) return novaluemax;
  lst.sort((i, j) => i - j);
  const max = lst[lst.length - 1];
  if (lst.length <= 5) return max;
  const q1 = lst[Math.floor(lst.length / 4)];
  const q2 = lst[Math.floor(lst.length * 3 / 4)];
  return Math.min(q2 + (q2 - q1) * 1.5, max);
}
function alleleInGenotypeStr(genotype, allele) {
  if (!genotype) return false;
  if (genotype.indexOf("/") != -1) {
    return genotype.split("/").indexOf(allele) != -1;
  }
  return genotype.split("|").indexOf(allele) != -1;
}
var gmmode = {
  genomic: "genomic",
  splicingrna: "splicing RNA",
  // if just 1 exon, use "RNA" as label
  exononly: "exon only",
  protein: "protein",
  gmsum: "aggregated exons"
};
function vcfcopymclass(m, block) {
  if (m.csq) {
    let useone;
    if (block.usegm) {
      useone = m.csq.find((i) => i._isoform == block.usegm.isoform);
      if (!useone) {
        if (block.gmmode == "genomic") {
        } else {
          m.__cim = true;
        }
      }
    }
    if (!useone) {
      useone = m.csq.find((i) => i.CANONICAL);
      if (!useone) {
        useone = m.csq[0];
        for (const q of m.csq) {
          if (q._csqrank < useone._csqrank) {
            useone = q;
          }
        }
      }
    }
    if (useone) {
      m.gene = useone._gene;
      m.isoform = useone._isoform;
      m.class = useone._class;
      m.dt = useone._dt;
      m.mname = useone._mname;
      if (m.class == mclassnoncoding) {
        delete m.class;
      }
    }
  } else if (m.ann) {
    let useone = null;
    if (block.usegm) {
      for (const q of m.ann) {
        if (q._isoform != block.usegm.isoform) continue;
        if (useone) {
          if (q._csqrank < useone._csqrank) {
            useone = q;
          }
        } else {
          useone = q;
        }
      }
      if (!useone && block.gmmode == gmmode.genomic) {
        useone = m.ann[0];
      }
    } else {
      useone = m.ann[0];
      for (const q of m.ann) {
        if (q._csqrank < useone._csqrank) {
          useone = q;
        }
      }
    }
    if (useone) {
      m.gene = useone._gene;
      m.isoform = useone._isoform;
      m.class = useone._class;
      m.dt = useone._dt;
      m.mname = useone._mname;
      if (m.class == mclassnoncoding) {
        delete m.class;
      }
    }
  }
  if (m.class == void 0) {
    if (mclass[m.type]) {
      m.class = m.type;
      m.dt = mclass[m.type].dt;
      m.mname = m.id && m.id != "." ? m.id : m.ref + ">" + m.alt;
      if (m.mname.length > 15) {
        m.mname = m.type;
      }
    } else {
      m.class = mclassnonstandard;
      m.dt = dtsnvindel;
      m.mname = m.type;
    }
  }
  delete m.type;
}
var not_annotated = "Unannotated";
function kernelDensityEstimator(kernel, X) {
  return function(V) {
    return X.map((x) => {
      return [x, V.map((v) => kernel(x - v)).reduce((i, j) => i + j, 0) / V.length];
    });
  };
}
function kernelEpanechnikov(k) {
  return function(v) {
    return Math.abs(v /= k) <= 1 ? 0.75 * (1 - v * v) / k : 0;
  };
}
var schemeCategory20 = [
  "#1f77b4",
  "#aec7e8",
  "#ff7f0e",
  "#ffbb78",
  "#2ca02c",
  "#98df8a",
  "#d62728",
  "#ff9896",
  "#9467bd",
  "#c5b0d5",
  "#8c564b",
  "#c49c94",
  "#e377c2",
  "#f7b6d2",
  "#7f7f7f",
  "#c7c7c7",
  "#bcbd22",
  "#dbdb8d",
  "#17becf",
  "#9edae5"
];
var schemeCategory2 = ["#e75480", "blue"];
function getColorScheme(number) {
  if (number > 20) {
    const scheme2 = [];
    for (let i = 0; i < number; i++) scheme2.push(rainbow(i / number));
    return scheme2;
  }
  if (number > 12) return schemeCategory20;
  else if (number > 8) return Paired;
  else if (number > 2) return Dark2;
  else return schemeCategory2;
}
function getColors(number) {
  const scheme2 = getColorScheme(number);
  return ordinal(scheme2);
}
var proteinDomainColors = [
  "#8dd3c7",
  "#bebada",
  "#fb8072",
  "#80b1d3",
  "#E8E89E",
  "#a6d854",
  "#fdb462",
  "#ffd92f",
  "#e5c494",
  "#b3b3b3"
];
function proteinDomainColorScale() {
  return ordinal().range(proteinDomainColors);
}
var truncatingMutations = ["F", "N", "L", "P"];
var proteinChangingMutations = ["F", "N", "L", "P", "D", "I", "ProteinAltering", "M"];
var synonymousMutations = ["S", "Intron", "Utr3", "Utr5", "noncoding", "E"];
var mutationClasses = Object.values(mclass).filter((m) => m.dt == dtsnvindel).map((m) => m.key);
var CNVClasses = Object.values(mclass).filter((m) => m.dt == dtcnv).map((m) => m.key);
var dtTerms = [
  {
    id: "snvindel",
    query: "snvindel",
    name: dt2label[dtsnvindel],
    parent_id: null,
    isleaf: true,
    type: DTSNVINDEL,
    dt: dtsnvindel,
    values: {}
  },
  {
    id: "cnv",
    query: "cnv",
    name: dt2label[dtcnv],
    parent_id: null,
    isleaf: true,
    type: DTCNV,
    dt: dtcnv,
    values: {}
  },
  {
    id: "fusion",
    query: "svfusion",
    name: dt2label[dtfusionrna],
    parent_id: null,
    isleaf: true,
    type: DTFUSION,
    dt: dtfusionrna,
    values: {}
  },
  {
    id: "sv",
    query: "svfusion",
    name: dt2label[dtsv],
    parent_id: null,
    isleaf: true,
    type: DTSV,
    dt: dtsv,
    values: {}
  },
  {
    id: "itd",
    query: "itd",
    name: dt2label[dtitd],
    parent_id: null,
    isleaf: true,
    type: DTITD,
    dt: dtitd,
    values: {}
  }
];
var colorScaleMap = {
  blueWhiteRed: { domain: [0, 0.5, 1], range: ["blue", "white", "red"] },
  greenWhiteRed: { domain: [0, 0.5, 1], range: ["green", "white", "red"] },
  // the methylation direction colors (dmrColors), so a heatmap matches the volcano and region views
  blueWhiteOrange: { domain: [0, 0.5, 1], range: [HYPO_COLOR, "white", HYPER_COLOR] },
  blueYellowRed: {
    domain: [0, 0.17, 0.33, 0.5, 0.67, 0.83, 1],
    range: ["#313695", "#649AC7", "#BCE1ED", "#FFFFBF", "#FDBE70", "#EA5839", "#A50026"]
  },
  greenBlackRed: {
    domain: [0, 0.17, 0.33, 0.5, 0.67, 0.83, 1],
    range: ["#00FF00", "#14E10C", "#1AAF10", "#000000", "#B01205", "#E20E03", "#FF0000"]
  },
  blueBlackYellow: {
    domain: [0, 0.17, 0.33, 0.5, 0.67, 0.83, 1],
    range: ["#0000FF", "#0000CC", "#000099", "#202020", "#999900", "#CCCC00", "#FFFF00"]
  },
  // when hierCluster z-score transformation is not performed, should use two-color scale
  whiteRed: { domain: [0, 1], range: ["white", "red"] }
};
function invalidcoord(thisgenome, chrom, start, stop) {
  if (!thisgenome) return "no genome";
  if (!chrom) return "no chr name";
  const chr = thisgenome.chrlookup[chrom.toUpperCase()];
  if (!chr) return "Invalid chromosome name: " + chr;
  if (!Number.isInteger(start)) return "Non-numerical position: " + start;
  if (start < 0 || start >= chr.len) return "Position out of range: " + start;
  if (!Number.isInteger(stop)) return "Non-numerical position: " + stop;
  if (stop < 0 || stop > chr.len) return "Position out of range: " + stop;
  if (start > stop) return "Start position is greater than stop";
  return false;
}
function string2pos(s, genome, donotextend) {
  s = s.replace(/,/g, "");
  const chr = genome.chrlookup[s.toUpperCase()];
  if (chr) {
    return {
      chr: chr.name,
      chrlen: chr.len,
      start: Math.max(0, Math.ceil(chr.len / 2) - 1e4),
      stop: Math.min(chr.len, Math.ceil(chr.len / 2) + 1e4)
    };
  }
  {
    const tmp2 = s.split(".");
    if (tmp2.length >= 2) {
      const chr2 = genome.chrlookup[tmp2[0].toUpperCase()];
      const pos = Number.parseInt(tmp2[1]);
      const e = invalidcoord(genome, tmp2[0], pos, pos + 1);
      if (!e) {
        const bpspan = 400;
        return {
          chr: chr2.name,
          chrlen: chr2.len,
          start: Math.max(0, pos - Math.ceil(bpspan / 2)),
          stop: Math.min(chr2.len, pos + Math.ceil(bpspan / 2)),
          actualposition: { position: pos, len: 1 }
        };
      }
    }
  }
  if (/[-:\s]-\d/.test(s)) return null;
  const tmp = s.split(/[-:\s]+/);
  if (tmp.length == 2) {
    const pos = Number.parseInt(tmp[1]);
    const e = invalidcoord(genome, tmp[0], pos, pos + 1);
    if (e) {
      return null;
    }
    const chr2 = genome.chrlookup[tmp[0].toUpperCase()];
    const bpspan = 400;
    return {
      chr: chr2.name,
      chrlen: chr2.len,
      start: Math.max(0, pos - Math.ceil(bpspan / 2)),
      stop: Math.min(chr2.len, pos + Math.ceil(bpspan / 2)),
      actualposition: { position: pos, len: 1 }
    };
  }
  if (tmp.length == 3) {
    let start = Number.parseInt(tmp[1]), stop = Number.parseInt(tmp[2]);
    const e = invalidcoord(genome, tmp[0], start, stop);
    if (e) {
      return null;
    }
    const actualposition = { position: start, len: stop - start };
    const chr2 = genome.chrlookup[tmp[0].toUpperCase()];
    if (!donotextend) {
      const minspan = 400;
      if (stop - start < minspan) {
        let center = Math.ceil((start + stop) / 2);
        if (center + minspan / 2 >= chr2.len) {
          center = chr2.len - Math.ceil(minspan / 2);
        }
        start = Math.max(0, center - Math.ceil(minspan / 2));
        stop = start + minspan;
      }
    }
    return {
      chr: chr2.name,
      chrlen: chr2.len,
      start,
      stop,
      actualposition
    };
  }
  return null;
}
function string2exactCoord(v, genome) {
  const match = /^(\S+?)(?:\s*:\s*|\s+)(\d+)(?:(?:\s*-\s*|\s+)(\d+))?$/.exec(v.replace(/,/g, "").trim());
  if (!match) return;
  const [, chrName, startStr, stopStr] = match;
  const start = Number(startStr);
  const stop = stopStr === void 0 ? start : Number(stopStr);
  if (start < 1 || start > stop || invalidcoord(genome, chrName, start - 1, stop)) return;
  return { chr: genome.chrlookup[chrName.toUpperCase()].name, start, stop };
}
var JT_na = "na";
var JT_canonical = "canonical";
var JT_exonskip = "exonskip";
var JT_exonaltuse = "exonaltuse";
var JT_a5ss = "a5ss";
var JT_a3ss = "a3ss";
var JT_mxe = "mxe";
var JT_ir = "IR";
var junctionShareMeasure = "share";
var JTypes = {
  [JT_canonical]: {
    color: "#0C72A8",
    name: "Canonical",
    desc: "The junction matches an intron of an annotated isoform."
  },
  [JT_exonskip]: {
    color: "#D14747",
    name: "ExonSkip",
    desc: "Exon skipping: the junction joins two exons of an isoform and skips one or more exons between them, and matches no intron of any other annotated isoform."
  },
  [JT_a5ss]: {
    color: "#476CD1",
    name: "A5SS",
    desc: "Alternative 5' splice site: the 3' end of the junction is at the start of an annotated exon, and its 5' end is not at the end of the upstream exon, but in that exon or in the intron after it."
  },
  [JT_a3ss]: {
    color: "#47B582",
    name: "A3SS",
    desc: "Alternative 3' splice site: the 5' end of the junction is at the end of an annotated exon, and its 3' end is not at the start of the downstream exon, but in that exon or in the intron before it."
  },
  [JT_exonaltuse]: {
    color: "#E69525",
    name: "AltExon",
    desc: "Alternative exon usage: the junction skips one or more exons of an isoform, and matches an intron of another annotated isoform."
  },
  [JT_mxe]: {
    color: "#A347D1",
    name: "MXE",
    desc: "Mutually exclusive exons: of two exons, a transcript includes either one or the other, but not both."
  },
  [JT_ir]: {
    color: "#A0A0A0",
    name: "IR",
    desc: "Intron retention: in some samples, the intron between the two ends of the junction is retained, rather than spliced out."
  },
  [JT_na]: {
    color: "#787854",
    name: "Unannotated",
    desc: "The junction matches no annotated intron, and has no annotated splicing event."
  }
};

export {
  category10,
  Tableau10,
  RdBu,
  Blues,
  Greys,
  Reds,
  plasma,
  DMR_SCAN_ELEMENT_TYPE,
  DEFAULT_MIN_CPGS,
  clearsMinDeltaBeta,
  SINGLECELL_LR_PLOT_NAME,
  isErrorResponse,
  CATEGORICAL,
  CONDITION,
  DATE,
  DNA_METHYLATION,
  FLOAT,
  GENE_VARIANT,
  GENE_EXPRESSION,
  ISOFORM_EXPRESSION,
  INTEGER,
  JUNCTION,
  LIGAND_RECEPTOR,
  METABOLITE_INTENSITY,
  MULTIVALUE,
  PROTEOME_ABUNDANCE,
  PROTEOME_DAP,
  PSEUDOBULK,
  SAMPLELST,
  SINGLECELL_CELLTYPE,
  SINGLECELL_GENE_EXPRESSION,
  SINGLECELL_NUMERIC_VALUE,
  SNP,
  SNP_LIST,
  SNP_LOCUS,
  SSGSEA,
  SURVIVAL,
  TERM_COLLECTION,
  COHORT,
  TermTypes,
  LRFeatureTypes,
  LRAggregateFeatures,
  PseudobulkAssay,
  HYPER_COLOR,
  HYPO_COLOR,
  STARBURST_COLORS,
  TermTypeGroups,
  defaultcolor,
  default_text_color,
  exoncolor,
  plotColor,
  IN_frame,
  OUT_frame,
  dtsnvindel,
  dtfusionrna,
  dtgeneexpression,
  dtcnv,
  dtsv,
  dtitd,
  dtdel,
  dtnloss,
  dtcloss,
  dtloh,
  dtmetaboliteintensity,
  dtssgsea,
  dtdnamethylation,
  dtproteomeabundance,
  dt2label,
  dt2lesion,
  mclass,
  mclassitd,
  mclassdel,
  mclassnloss,
  mclasscloss,
  mclassutr3,
  mclassutr5,
  mclassnonstandard,
  mclasstester,
  mclassfusionrna,
  mclasssv,
  mclasscnvgain,
  mclasscnvloss,
  mclasscnvAmp,
  mclasscnvHomozygousDel,
  mclasscnvloh,
  mclasssnv,
  mclassmnv,
  mclassinsertion,
  mclassdeletion,
  mds3tkMclass,
  dt2color,
  applyOverrides,
  vepinfo,
  morigin,
  moriginsomatic,
  morigingermline,
  moriginrelapse,
  morigingermlinepathogenic,
  morigingermlinenonpathogenic,
  isGermlineOrigin,
  tkt,
  validtkt,
  codon_stop,
  nt2aa,
  bplen,
  basecolor,
  basecompliment,
  spliceeventchangegmexon,
  validate_vcfinfofilter,
  contigNameNoChr2,
  getMax_byiqr,
  alleleInGenotypeStr,
  gmmode,
  vcfcopymclass,
  kernelDensityEstimator,
  kernelEpanechnikov,
  getColorScheme,
  getColors,
  proteinDomainColorScale,
  truncatingMutations,
  proteinChangingMutations,
  synonymousMutations,
  mutationClasses,
  CNVClasses,
  dtTerms,
  colorScaleMap,
  invalidcoord,
  string2pos,
  string2exactCoord,
  JT_canonical,
  JT_exonskip,
  JT_exonaltuse,
  JT_a5ss,
  JT_a3ss,
  JT_mxe,
  JT_ir,
  junctionShareMeasure,
  JTypes,
  common_exports
};
//# sourceMappingURL=chunk-2DGBNLMN.js.map
