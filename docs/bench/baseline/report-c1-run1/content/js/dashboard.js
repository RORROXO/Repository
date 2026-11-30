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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9669211195928753, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "GET /books/23"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/22"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/21"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/20"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/27"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/26"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/25"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/24"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/29"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/28"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/34"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/33"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/32"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/31"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/38"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/37"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/36"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/35"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/30"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/39"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/45"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/44"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/43"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/42"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/49"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/48"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/47"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/46"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/41"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/40"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/56"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/55"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/54"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/53"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/1"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/59"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/58"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/57"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/4"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/5"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/2"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/3"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/8"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/52"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/9"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/51"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/6"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/50"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/7"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/67"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/66"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/65"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/64"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/69"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/68"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/63"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/62"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/61"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/60"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/78"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/77"], "isController": false}, {"data": [0.8673469387755102, 500, 1500, "GET /loans/overdue"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/76"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/75"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/79"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/70"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/74"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/73"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/72"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/71"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/89"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/88"], "isController": false}, {"data": [1.0, 500, 1500, "GET /members"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/87"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/86"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/81"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/80"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/85"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/84"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/83"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/82"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/12"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/11"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/10"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/98"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/97"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/16"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/15"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/14"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/13"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/92"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/91"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/90"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/96"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/95"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/94"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/93"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/19"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/18"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/17"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 393, 0, 0.0, 151.74045801526717, 1, 939, 80.0, 479.0, 516.0999999999997, 703.0800000000002, 6.551637909477369, 180.9436734183546, 0.9547145901058598], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["GET /books/23", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/22", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/21", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/20", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/27", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/26", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/25", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/24", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/29", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/28", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/34", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/33", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/32", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/31", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/38", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/37", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/36", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/35", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/30", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/39", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/45", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/44", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books", 99, 0, 0.0, 115.1515151515152, 80, 161, 113.0, 134.0, 149.0, 161.0, 1.6504126031507877, 133.8655464647412, 0.2353127344336084], "isController": false}, {"data": ["GET /books/43", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/42", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/49", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/48", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/47", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/46", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/41", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/40", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/56", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/55", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/54", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/53", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/1", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 104.00390625, 72.265625], "isController": false}, {"data": ["GET /books/59", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/58", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/57", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/4", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 69.3359375, 48.177083333333336], "isController": false}, {"data": ["GET /books/5", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 104.00390625, 72.265625], "isController": false}, {"data": ["GET /books/2", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 69.3359375, 48.177083333333336], "isController": false}, {"data": ["GET /books/3", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 208.0078125, 144.53125], "isController": false}, {"data": ["GET /books/8", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 69.3359375, 48.177083333333336], "isController": false}, {"data": ["GET /books/52", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/9", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.001953125, 36.1328125], "isController": false}, {"data": ["GET /books/51", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/6", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.001953125, 36.1328125], "isController": false}, {"data": ["GET /books/50", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/7", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 104.00390625, 72.265625], "isController": false}, {"data": ["GET /books/67", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/66", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/65", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/64", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/69", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/68", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/63", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/62", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/61", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/60", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/78", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/77", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /loans/overdue", 98, 0, 0.0, 478.5918367346938, 213, 939, 470.0, 549.7000000000003, 640.0999999999998, 939.0, 1.641238632747735, 34.14866241144848, 0.24682690375307734], "isController": false}, {"data": ["GET /books/76", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/75", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/79", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/70", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/74", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/73", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/72", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/71", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/89", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/88", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /members", 98, 0, 0.0, 10.806122448979588, 4, 22, 10.5, 14.0, 17.049999999999997, 22.0, 1.6530877317274768, 12.8921470952887, 0.23892283622623686], "isController": false}, {"data": ["GET /books/87", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/86", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/81", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/80", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/85", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/84", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/83", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/82", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/12", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/11", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/10", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/98", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/97", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/16", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/15", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/14", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/13", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/92", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/91", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/90", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/96", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/95", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/94", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/93", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/19", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/18", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/17", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 393, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
