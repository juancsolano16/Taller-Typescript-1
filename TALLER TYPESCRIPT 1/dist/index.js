"use strict";
var _a;
var seriesTableBody = document.getElementById("series-table-body");
for (var _i = 0, series_1 = series; _i < series_1.length; _i++) {
    var serie = series_1[_i];
    var row = document.createElement("tr");
    row.innerHTML = "\n    <td>".concat(serie.id, "</td>\n    <td><a href=\"").concat(serie.url, "\" target=\"_blank\">").concat(serie.nombre, "</a></td>\n    <td>").concat(serie.canal, "</td>\n    <td>").concat(serie.temporadas, "</td>\n  ");
    seriesTableBody.appendChild(row);
}
var totalSeasons = series.reduce(function (sum, serie) { return sum + serie.temporadas; }, 0);
var averageSeasons = totalSeasons / series.length;
var promedioText = document.createElement("p");
promedioText.textContent = "Promedio de temporadas: ".concat(averageSeasons.toFixed(2));
(_a = seriesTableBody.parentElement) === null || _a === void 0 ? void 0 : _a.appendChild(promedioText);
