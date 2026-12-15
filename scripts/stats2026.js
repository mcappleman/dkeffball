$(document).ready(function () {
  $("#table2026").DataTable({
    order: [[2, "desc"]],
    searching: false,
    sDom: "",
    lengthMenu: [[-1], ["All"]],
    data: data2026,
    columns: yearColumnNames,
  });

  $("#highScores2026").DataTable({
    order: [[2, "desc"]],
    sDom: "",
    data: highScores2026,
    columns: scoreColumnNames,
  });

  $("#lowScores2026").DataTable({
    order: [[2, "asc"]],
    sDom: "",
    data: lowScores2026,
    columns: scoreColumnNames,
  });

  $("#blowouts2026").DataTable({
    order: [[5, "desc"]],
    sDom: "",
    data: blowouts2026,
    columns: gameColumnNames,
  });

  $("#closeGames2026").DataTable({
    order: [[5, "asc"]],
    sDom: "",
    data: closeGames2026,
    columns: gameColumnNames,
  });

  $("#highest2026").DataTable({
    order: [[5, "desc"]],
    sDom: "",
    data: highest2026,
    columns: gameScoringColumnNames,
  });

  $("#dumpster2026").DataTable({
    order: [[5, "asc"]],
    sDom: "",
    data: dumpster2026,
    columns: gameScoringColumnNames,
  });

  $("#fortunate2026").DataTable({
    order: [[5, "asc"]],
    sDom: "",
    data: fortunate2026,
    columns: fortunateColumnNames,
  });

  $("#unfortunate2026").DataTable({
    order: [[5, "desc"]],
    sDom: "",
    data: unfortunate2026,
    columns: fortunateColumnNames,
  });
});

var data2026 = [
  ["Willis", 14, 10, 4, 0, 1745.74, 1457.68, 124.70, 104.12, 114, 40, 0, "74.03%", 10.36, 3.64, -0.36],
  ["Ean", 14, 10, 4, 0, 1645.66, 1329.00, 117.55, 94.93, 101, 53, 0, "65.58%", 9.18, 4.82, 0.82],
  ["Sawyer", 14, 9, 5, 0, 1585.00, 1432.90, 113.21, 102.35, 87, 67, 0, "56.49%", 7.91, 6.09, 1.09],
  ["Majors", 14, 9, 5, 0, 1505.38, 1452.42, 107.53, 103.74, 83, 71, 0, "53.90%", 7.55, 6.45, 1.45],
  ["Trevor", 14, 8, 6, 0, 1565.72, 1522.32, 111.84, 108.74, 86, 68, 0, "55.84%", 7.82, 6.18, 0.18],
  ["Basil", 14, 7, 7, 0, 1491.60, 1484.64, 106.54, 106.05, 73, 81, 0, "47.40%", 6.64, 7.36, 0.36],
  ["Sam", 14, 7, 7, 0, 1485.78, 1648.66, 106.13, 117.76, 86, 68, 0, "55.84%", 7.82, 6.18, -0.82],
  ["Ross", 14, 6, 8, 0, 1472.74, 1449.32, 105.20, 103.52, 80, 74, 0, "51.95%", 7.27, 6.73, -1.27],
  ["Chaz", 14, 6, 8, 0, 1375.94, 1442.74, 98.28, 103.05, 61, 93, 0, "39.61%", 5.55, 8.45, 0.45],
  ["Hunter", 14, 7, 7, 0, 1327.42, 1334.86, 94.82, 95.35, 53, 101, 0, "34.42%", 4.82, 9.18, 2.18],
  ["Matt", 14, 3, 11, 0, 1391.72, 1693.54, 99.41, 120.97, 62, 92, 0, "40.26%", 5.64, 8.36, -2.64],
  ["Jared", 14, 2, 12, 0, 1255.02, 1599.64, 89.64, 114.26, 38, 116, 0, "24.68%", 3.45, 10.55, -1.45],
];

var highScores2026 = [
  ["Ean", 10, 174.58, "Matt"],
  ["Sawyer", 14, 165.78, "Sam"],
  ["Willis", 14, 161.94, "Matt"],
  ["Basil", 10, 157.76, "Ross"],
  ["Trevor", 10, 156.86, "Willis"],
  ["Willis", 2, 156.58, "Matt"],
  ["Ross", 11, 153.74, "Jared"],
  ["Sam", 12, 146.34, "Basil"],
  ["Sawyer", 9, 146.28, "Basil"],
  ["Trevor", 13, 145.22, "Sam"],
];

var lowScores2026 = [
  ["Jared", 11, 54.96, "Ross"],
  ["Basil", 6, 55.94, "Hunter"],
  ["Jared", 13, 58.02, "Basil"],
  ["Ross", 5, 64.44, "Ean"],
  ["Sam", 3, 64.54, "Ean"],
  ["Chaz", 12, 66.96, "Majors"],
  ["Sam", 2, 67.16, "Sawyer"],
  ["Chaz", 6, 68.28, "Willis"],
  ["Hunter", 9, 70.14, "Matt"],
  ["Jared", 14, 71.74, "Hunter"],
];

var blowouts2026 = [
  [11, "Ross", 153.74, "Jared", 54.96, 98.78],
  [10, "Ean", 174.58, "Matt", 86.78, 87.8],
  [14, "Sawyer", 165.78, "Sam", 82.66, 83.12],
  [10, "Basil", 157.76, "Ross", 88.62, 69.14],
  [9, "Trevor", 141.38, "Majors", 73.66, 67.72],
  [5, "Ean", 130.44, "Ross", 64.44, 66],
  [3, "Ean", 127.38, "Sam", 64.54, 62.84],
  [12, "Ross", 132.20, "Trevor", 74.00, 58.2],
  [3, "Willis", 133.96, "Jared", 78.26, 55.7],
  [4, "Hunter", 126.58, "Willis", 72.18, 54.4],
];

var closeGames2026 = [
  [2, "Basil", 96.38, "Ean", 96.36, 0.02],
  [13, "Hunter", 84.70, "Sawyer", 84.36, 0.34],
  [8, "Trevor", 116.46, "Matt", 116.00, 0.46],
  [6, "Ean", 116.64, "Trevor", 115.56, 1.08],
  [5, "Chaz", 118.30, "Basil", 117.20, 1.1],
  [5, "Sawyer", 130.98, "Matt", 129.28, 1.7],
  [13, "Willis", 98.20, "Ross", 96.46, 1.74],
  [7, "Sam", 138.74, "Jared", 134.92, 3.82],
  [1, "Ross", 136.66, "Sam", 132.66, 4],
  [1, "Basil", 111.16, "Matt", 106.72, 4.44],
];

var highest2026 = [
  [10, "Trevor", 156.86, "Willis", 136.36, 293.22],
  [9, "Sawyer", 146.28, "Basil", 130.14, 276.42],
  [7, "Sam", 138.74, "Jared", 134.92, 273.66],
  [14, "Willis", 161.94, "Matt", 111.60, 273.54],
  [1, "Ross", 136.66, "Sam", 132.66, 269.32],
  [5, "Sam", 135.64, "Willis", 128.82, 264.46],
  [10, "Ean", 174.58, "Matt", 86.78, 261.36],
  [2, "Willis", 156.58, "Matt", 104.62, 261.20],
  [5, "Sawyer", 130.98, "Matt", 129.28, 260.26],
  [5, "Majors", 137.90, "Hunter", 119.96, 257.86],
];

var dumpster2026 = [
  [13, "Basil", 75.24, "Jared", 58.02, 133.26],
  [6, "Hunter", 80.80, "Basil", 55.94, 136.74],
  [13, "Hunter", 84.70, "Sawyer", 84.36, 169.06],
  [9, "Matt", 100.42, "Hunter", 70.14, 170.56],
  [10, "Hunter", 98.06, "Sam", 74.52, 172.58],
  [14, "Hunter", 101.66, "Jared", 71.74, 173.40],
  [6, "Willis", 107.38, "Chaz", 68.28, 175.66],
  [14, "Ean", 99.56, "Basil", 76.18, 175.74],
  [11, "Sawyer", 94.20, "Chaz", 82.96, 177.16],
  [12, "Majors", 112.34, "Chaz", 66.96, 179.30],
];

var fortunate2026 = [
  [13, "Basil", 75.24, "Jared", 58.02, 75.24],
  [6, "Hunter", 80.80, "Basil", 55.94, 80.80],
  [13, "Hunter", 84.70, "Sawyer", 84.36, 84.70],
  [11, "Sawyer", 94.20, "Chaz", 82.96, 94.20],
  [2, "Basil", 96.38, "Ean", 96.36, 96.38],
  [10, "Majors", 96.50, "Sawyer", 84.10, 96.50],
  [7, "Sawyer", 96.86, "Ross", 86.22, 96.86],
  [6, "Matt", 96.86, "Ross", 90.10, 96.86],
  [9, "Sam", 97.40, "Ean", 86.98, 97.40],
  [2, "Hunter", 97.94, "Jared", 88.68, 97.94],
];

var unfortunate2026 = [
  [10, "Trevor", 156.86, "Willis", 136.36, 136.36],
  [7, "Sam", 138.74, "Jared", 134.92, 134.92],
  [1, "Ross", 136.66, "Sam", 132.66, 132.66],
  [9, "Sawyer", 146.28, "Basil", 130.14, 130.14],
  [5, "Sawyer", 130.98, "Matt", 129.28, 129.28],
  [5, "Sam", 135.64, "Willis", 128.82, 128.82],
  [3, "Basil", 132.68, "Sawyer", 122.74, 122.74],
  [5, "Majors", 137.90, "Hunter", 119.96, 119.96],
  [5, "Chaz", 118.30, "Basil", 117.20, 117.20],
  [14, "Trevor", 122.28, "Chaz", 116.02, 116.02],
];
