/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.4036585365853659, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "GET /books/23"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/22"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/21"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/20"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/27"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/26"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/25"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/24"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/29"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/28"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/34"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/33"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/32"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/31"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/38"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/37"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/36"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/35"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/30"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/39"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/100"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/45"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/44"], "isController": false}, {"data": [0.013636363636363636, 500, 1500, "GET /books"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/43"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/42"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/49"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/48"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/47"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/46"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/41"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/40"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/56"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/55"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/54"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/53"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/1"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/59"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/58"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/57"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/4"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/5"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/2"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/3"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/8"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/52"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/9"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/51"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/6"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/50"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/7"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/67"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/66"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/65"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/64"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/69"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/68"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/63"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/62"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/61"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/60"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/78"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/77"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/76"], "isController": false}, {"data": [0.0, 500, 1500, "GET /loans/overdue"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/75"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/79"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/70"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/74"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/73"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/72"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/71"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/89"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/88"], "isController": false}, {"data": [0.64, 500, 1500, "GET /members"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/87"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/86"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/81"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/80"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/85"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/84"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/83"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/82"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/12"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/11"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/99"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/10"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/98"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/97"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/16"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/15"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/14"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/13"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/92"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/91"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/90"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/96"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/95"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/94"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/93"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/19"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/18"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/17"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 410, 0, 0.0, 17080.670731707316, 1, 67217, 2322.5, 57990.1, 59968.35, 63512.95, 5.371765476580413, 154.6512139698657, 0.7824271208647232], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["GET /books/23", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/22", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/21", 1, 0, 0.0, 29.0, 29, 29, 29.0, 29.0, 29.0, 29.0, 34.48275862068965, 7.273706896551724, 5.0175107758620685], "isController": false}, {"data": ["GET /books/20", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/27", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/26", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/25", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/24", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/29", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/28", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/34", 1, 0, 0.0, 13.0, 13, 13, 13.0, 13.0, 13.0, 13.0, 76.92307692307693, 16.22596153846154, 11.192908653846155], "isController": false}, {"data": ["GET /books/33", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/32", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/31", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/38", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/37", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/36", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/35", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/30", 1, 0, 0.0, 31.0, 31, 31, 31.0, 31.0, 31.0, 31.0, 32.25806451612903, 6.804435483870968, 4.693800403225806], "isController": false}, {"data": ["GET /books/39", 1, 0, 0.0, 24.0, 24, 24, 24.0, 24.0, 24.0, 24.0, 41.666666666666664, 8.7890625, 6.062825520833333], "isController": false}, {"data": ["GET /books/100", 1, 0, 0.0, 60.0, 60, 60, 60.0, 60.0, 60.0, 60.0, 16.666666666666668, 3.531901041666667, 2.44140625], "isController": false}, {"data": ["GET /books/45", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/44", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books", 110, 0, 0.0, 10868.618181818181, 1220, 16978, 11439.5, 14341.2, 15326.949999999999, 16909.36, 1.551568494696457, 125.84826607812853, 0.22121972678289326], "isController": false}, {"data": ["GET /books/43", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/42", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/49", 1, 0, 0.0, 41.0, 41, 41, 41.0, 41.0, 41.0, 41.0, 24.390243902439025, 5.1448170731707314, 3.5489710365853657], "isController": false}, {"data": ["GET /books/48", 1, 0, 0.0, 25.0, 25, 25, 25.0, 25.0, 25.0, 25.0, 40.0, 8.4375, 5.8203125], "isController": false}, {"data": ["GET /books/47", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/46", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/41", 1, 0, 0.0, 44.0, 44, 44, 44.0, 44.0, 44.0, 44.0, 22.727272727272727, 4.794034090909091, 3.3069957386363638], "isController": false}, {"data": ["GET /books/40", 1, 0, 0.0, 48.0, 48, 48, 48.0, 48.0, 48.0, 48.0, 20.833333333333332, 4.39453125, 3.0314127604166665], "isController": false}, {"data": ["GET /books/56", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/55", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/54", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/53", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/1", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 69.3359375, 48.177083333333336], "isController": false}, {"data": ["GET /books/59", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/58", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/57", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/4", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 69.3359375, 48.177083333333336], "isController": false}, {"data": ["GET /books/5", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 69.3359375, 48.177083333333336], "isController": false}, {"data": ["GET /books/2", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 104.00390625, 72.265625], "isController": false}, {"data": ["GET /books/3", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 104.00390625, 72.265625], "isController": false}, {"data": ["GET /books/8", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 104.00390625, 72.265625], "isController": false}, {"data": ["GET /books/52", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/9", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 104.00390625, 72.265625], "isController": false}, {"data": ["GET /books/51", 1, 0, 0.0, 43.0, 43, 43, 43.0, 43.0, 43.0, 43.0, 23.25581395348837, 4.905523255813954, 3.38390261627907], "isController": false}, {"data": ["GET /books/6", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 104.00390625, 72.265625], "isController": false}, {"data": ["GET /books/50", 1, 0, 0.0, 19.0, 19, 19, 19.0, 19.0, 19.0, 19.0, 52.63157894736842, 11.101973684210527, 7.658305921052632], "isController": false}, {"data": ["GET /books/7", 1, 0, 0.0, 24.0, 24, 24, 24.0, 24.0, 24.0, 24.0, 41.666666666666664, 8.6669921875, 6.022135416666667], "isController": false}, {"data": ["GET /books/67", 1, 0, 0.0, 21.0, 21, 21, 21.0, 21.0, 21.0, 21.0, 47.61904761904761, 10.044642857142856, 6.928943452380952], "isController": false}, {"data": ["GET /books/66", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/65", 1, 0, 0.0, 92.0, 92, 92, 92.0, 92.0, 92.0, 92.0, 10.869565217391305, 2.2927989130434785, 1.5816066576086958], "isController": false}, {"data": ["GET /books/64", 1, 0, 0.0, 16.0, 16, 16, 16.0, 16.0, 16.0, 16.0, 62.5, 13.18359375, 9.09423828125], "isController": false}, {"data": ["GET /books/69", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/68", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/63", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/62", 1, 0, 0.0, 15.0, 15, 15, 15.0, 15.0, 15.0, 15.0, 66.66666666666667, 14.0625, 9.700520833333334], "isController": false}, {"data": ["GET /books/61", 1, 0, 0.0, 18.0, 18, 18, 18.0, 18.0, 18.0, 18.0, 55.55555555555555, 11.71875, 8.083767361111112], "isController": false}, {"data": ["GET /books/60", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/78", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 21.09375, 14.55078125], "isController": false}, {"data": ["GET /books/77", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/76", 1, 0, 0.0, 117.0, 117, 117, 117.0, 117.0, 117.0, 117.0, 8.547008547008549, 1.8028846153846152, 1.243656517094017], "isController": false}, {"data": ["GET /loans/overdue", 100, 0, 0.0, 57345.72, 49282, 67217, 57299.5, 61194.3, 63073.09999999999, 67184.63999999998, 1.3351313101643547, 27.77959735777514, 0.20079123219268616], "isController": false}, {"data": ["GET /books/75", 1, 0, 0.0, 35.0, 35, 35, 35.0, 35.0, 35.0, 35.0, 28.57142857142857, 6.0267857142857135, 4.157366071428571], "isController": false}, {"data": ["GET /books/79", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/70", 1, 0, 0.0, 43.0, 43, 43, 43.0, 43.0, 43.0, 43.0, 23.25581395348837, 4.905523255813954, 3.38390261627907], "isController": false}, {"data": ["GET /books/74", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/73", 1, 0, 0.0, 33.0, 33, 33, 33.0, 33.0, 33.0, 33.0, 30.303030303030305, 6.392045454545454, 4.409327651515151], "isController": false}, {"data": ["GET /books/72", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/71", 1, 0, 0.0, 79.0, 79, 79, 79.0, 79.0, 79.0, 79.0, 12.658227848101266, 2.670094936708861, 1.8418710443037976], "isController": false}, {"data": ["GET /books/89", 1, 0, 0.0, 177.0, 177, 177, 177.0, 177.0, 177.0, 177.0, 5.649717514124294, 1.1917372881355932, 0.8220780367231639], "isController": false}, {"data": ["GET /books/88", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /members", 100, 0, 0.0, 712.8200000000002, 6, 1822, 608.0, 1332.3000000000002, 1697.9999999999998, 1821.6, 4.920291281243849, 38.37250602735681, 0.7111358492422751], "isController": false}, {"data": ["GET /books/87", 1, 0, 0.0, 25.0, 25, 25, 25.0, 25.0, 25.0, 25.0, 40.0, 8.4375, 5.8203125], "isController": false}, {"data": ["GET /books/86", 1, 0, 0.0, 17.0, 17, 17, 17.0, 17.0, 17.0, 17.0, 58.8235294117647, 12.408088235294116, 8.559283088235293], "isController": false}, {"data": ["GET /books/81", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/80", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/85", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/84", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/83", 1, 0, 0.0, 20.0, 20, 20, 20.0, 20.0, 20.0, 20.0, 50.0, 10.546875, 7.275390625], "isController": false}, {"data": ["GET /books/82", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/12", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/11", 1, 0, 0.0, 70.0, 70, 70, 70.0, 70.0, 70.0, 70.0, 14.285714285714285, 3.0133928571428568, 2.0786830357142856], "isController": false}, {"data": ["GET /books/99", 1, 0, 0.0, 126.0, 126, 126, 126.0, 126.0, 126.0, 126.0, 7.936507936507936, 1.6741071428571428, 1.1548239087301588], "isController": false}, {"data": ["GET /books/10", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/98", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/97", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/16", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/15", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/14", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/13", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/92", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/91", 1, 0, 0.0, 37.0, 37, 37, 37.0, 37.0, 37.0, 37.0, 27.027027027027028, 5.701013513513514, 3.932643581081081], "isController": false}, {"data": ["GET /books/90", 1, 0, 0.0, 17.0, 17, 17, 17.0, 17.0, 17.0, 17.0, 58.8235294117647, 12.408088235294116, 8.559283088235293], "isController": false}, {"data": ["GET /books/96", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/95", 1, 0, 0.0, 158.0, 158, 158, 158.0, 158.0, 158.0, 158.0, 6.329113924050633, 1.3350474683544304, 0.9209355221518988], "isController": false}, {"data": ["GET /books/94", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/93", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.3671875, 18.1884765625], "isController": false}, {"data": ["GET /books/19", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/18", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/17", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 410, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
