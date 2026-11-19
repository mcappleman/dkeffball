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
  ["Willis", 10, 6, 4, 0, 1225.98, 1044.22, 122.60, 104.42, 76, 34, 0, "69.09%", 6.91, 3.09, -0.91],
  ["Ean", 10, 7, 3, 0, 1200.08, 951.04, 120.01, 95.10, 75, 35, 0, "68.18%", 6.82, 3.18, 0.18],
  ["Sawyer", 10, 7, 3, 0, 1130.54, 1044.76, 113.05, 104.48, 63, 47, 0, "57.27%", 5.73, 4.27, 1.27],
  ["Sam", 10, 5, 5, 0, 1051.66, 1157.44, 105.17, 115.74, 58, 52, 0, "52.73%", 5.27, 4.73, -0.27],
  ["Majors", 10, 5, 5, 0, 1058.46, 1115.16, 105.85, 111.52, 55, 55, 0, "50.00%", 5.00, 5.00, 0.00],
  ["Basil", 10, 6, 4, 0, 1134.14, 1064.40, 113.41, 106.44, 60, 50, 0, "54.55%", 5.45, 4.55, 0.55],
  ["Trevor", 10, 5, 5, 0, 1119.52, 1094.02, 111.95, 109.40, 57, 53, 0, "51.82%", 5.18, 4.82, -0.18],
  ["Matt", 10, 3, 7, 0, 1017.74, 1169.70, 101.77, 116.97, 50, 60, 0, "45.45%", 4.55, 5.45, -1.55],
  ["Ross", 10, 4, 6, 0, 997.86, 1117.12, 99.79, 111.71, 51, 59, 0, "46.36%", 4.64, 5.36, -0.64],
  ["Chaz", 10, 6, 4, 0, 1021.60, 999.56, 102.16, 99.96, 46, 64, 0, "41.82%", 4.18, 5.82, 1.82],
  ["Hunter", 10, 5, 5, 0, 954.40, 930.76, 95.44, 93.08, 38, 72, 0, "34.55%", 3.45, 6.55, 1.55],
  ["Jared", 10, 1, 9, 0, 945.28, 1169.08, 94.53, 116.91, 31, 79, 0, "28.18%", 2.82, 7.18, -1.82],
];

var highScores2026 = [
  ["Ean", 10, 174.58, "Matt"],
  ["Basil", 10, 157.76, "Ross"],
  ["Trevor", 10, 156.86, "Willis"],
  ["Willis", 2, 156.58, "Matt"],
  ["Sawyer", 9, 146.28, "Basil"],
  ["Trevor", 9, 141.38, "Majors"],
  ["Ross", 4, 140.28, "Trevor"],
  ["Ean", 8, 139.70, "Jared"],
  ["Sam", 7, 138.74, "Jared"],
  ["Majors", 5, 137.90, "Hunter"],
];

var lowScores2026 = [
  ["Basil", 6, 55.94, "Hunter"],
  ["Ross", 5, 64.44, "Ean"],
  ["Sam", 3, 64.54, "Ean"],
  ["Sam", 2, 67.16, "Sawyer"],
  ["Chaz", 6, 68.28, "Willis"],
  ["Hunter", 9, 70.14, "Matt"],
  ["Willis", 4, 72.18, "Hunter"],
  ["Chaz", 2, 72.66, "Trevor"],
  ["Jared", 10, 72.72, "Chaz"],
  ["Majors", 9, 73.66, "Trevor"],
];

var blowouts2026 = [
  [10, "Ean", 174.58, "Matt", 86.78, 87.8],
  [10, "Basil", 157.76, "Ross", 88.62, 69.14],
  [9, "Trevor", 141.38, "Majors", 73.66, 67.72],
  [5, "Ean", 130.44, "Ross", 64.44, 66],
  [3, "Ean", 127.38, "Sam", 64.54, 62.84],
  [3, "Willis", 133.96, "Jared", 78.26, 55.7],
  [4, "Hunter", 126.58, "Willis", 72.18, 54.4],
  [2, "Sawyer", 121.40, "Sam", 67.16, 54.24],
  [7, "Willis", 135.40, "Majors", 83.28, 52.12],
  [2, "Willis", 156.58, "Matt", 104.62, 51.96],
];

var closeGames2026 = [
  [2, "Basil", 96.38, "Ean", 96.36, 0.02],
  [8, "Trevor", 116.46, "Matt", 116.00, 0.46],
  [6, "Ean", 116.64, "Trevor", 115.56, 1.08],
  [5, "Chaz", 118.30, "Basil", 117.20, 1.1],
  [5, "Sawyer", 130.98, "Matt", 129.28, 1.7],
  [7, "Sam", 138.74, "Jared", 134.92, 3.82],
  [1, "Ross", 136.66, "Sam", 132.66, 4],
  [1, "Basil", 111.16, "Matt", 106.72, 4.44],
  [1, "Sawyer", 99.06, "Trevor", 93.60, 5.46],
  [6, "Matt", 96.86, "Ross", 90.10, 6.76],
];

var highest2026 = [
  [10, "Trevor", 156.86, "Willis", 136.36, 293.22],
  [9, "Sawyer", 146.28, "Basil", 130.14, 276.42],
  [7, "Sam", 138.74, "Jared", 134.92, 273.66],
  [1, "Ross", 136.66, "Sam", 132.66, 269.32],
  [5, "Sam", 135.64, "Willis", 128.82, 264.46],
  [10, "Ean", 174.58, "Matt", 86.78, 261.36],
  [2, "Willis", 156.58, "Matt", 104.62, 261.20],
  [5, "Sawyer", 130.98, "Matt", 129.28, 260.26],
  [5, "Majors", 137.90, "Hunter", 119.96, 257.86],
  [3, "Basil", 132.68, "Sawyer", 122.74, 255.42],
];

var dumpster2026 = [
  [6, "Hunter", 80.80, "Basil", 55.94, 136.74],
  [9, "Matt", 100.42, "Hunter", 70.14, 170.56],
  [10, "Hunter", 98.06, "Sam", 74.52, 172.58],
  [6, "Willis", 107.38, "Chaz", 68.28, 175.66],
  [10, "Majors", 96.50, "Sawyer", 84.10, 180.60],
  [3, "Matt", 103.20, "Hunter", 78.52, 181.72],
  [7, "Sawyer", 96.86, "Ross", 86.22, 183.08],
  [9, "Sam", 97.40, "Ean", 86.98, 184.38],
  [8, "Ross", 98.88, "Hunter", 85.68, 184.56],
  [2, "Hunter", 97.94, "Jared", 88.68, 186.62],
];

var fortunate2026 = [
  [6, "Hunter", 80.80, "Basil", 55.94, 80.80],
  [2, "Basil", 96.38, "Ean", 96.36, 96.38],
  [10, "Majors", 96.50, "Sawyer", 84.10, 96.50],
  [7, "Sawyer", 96.86, "Ross", 86.22, 96.86],
  [6, "Matt", 96.86, "Ross", 90.10, 96.86],
  [9, "Sam", 97.40, "Ean", 86.98, 97.40],
  [2, "Hunter", 97.94, "Jared", 88.68, 97.94],
  [10, "Hunter", 98.06, "Sam", 74.52, 98.06],
  [8, "Ross", 98.88, "Hunter", 85.68, 98.88],
  [1, "Sawyer", 99.06, "Trevor", 93.60, 99.06],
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
  [8, "Trevor", 116.46, "Matt", 116.00, 116.00],
];
