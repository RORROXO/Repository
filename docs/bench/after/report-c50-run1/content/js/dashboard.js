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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7341666666666666, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "GET /books/23"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/22"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/21"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/20"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/27"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/26"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/25"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/24"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/29"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/28"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/34"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/33"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/32"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/31"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/38"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/37"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/36"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/35"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/109"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/30"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/102"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/101"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/104"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/103"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/106"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/105"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/108"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/107"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/39"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/100"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/45"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/44"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/43"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/42"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/49"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/48"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/47"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/46"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/41"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/40"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/150"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/56"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/55"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/54"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/53"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/1"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/59"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/58"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/57"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/4"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/5"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/2"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/3"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/8"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/52"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/9"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/51"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/6"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/50"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/7"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/67"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/66"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/65"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/64"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/69"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/68"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/63"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/62"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/61"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/60"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/135"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/134"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/137"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/136"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/139"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/138"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/131"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/130"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/133"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/132"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/78"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/77"], "isController": false}, {"data": [0.0, 500, 1500, "GET /loans/overdue"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/76"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/75"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/79"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/70"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/74"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/73"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/72"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/71"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/146"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/145"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/148"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/147"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/149"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/140"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/142"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/141"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/144"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/143"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/89"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/88"], "isController": false}, {"data": [0.9366666666666666, 500, 1500, "GET /members"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/87"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/86"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/81"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/80"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/85"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/84"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/83"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/82"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/113"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/112"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/115"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/114"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/117"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/116"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/119"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/118"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/111"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/110"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/12"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/11"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/99"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/10"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/98"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/97"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/16"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/15"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/14"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/13"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/92"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/91"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/90"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/96"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/95"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/94"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/93"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/124"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/123"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/126"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/125"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/128"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/127"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/129"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/19"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/18"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/17"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/120"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/122"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/121"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 600, 0, 0.0, 5771.289999999999, 1, 27569, 105.0, 23196.7, 24968.6, 26865.170000000002, 8.44261833736703, 61.77670230888023, 1.2311052442730905], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["GET /books/23", 1, 0, 0.0, 7.0, 7, 7, 7.0, 7.0, 7.0, 7.0, 142.85714285714286, 30.13392857142857, 20.786830357142858], "isController": false}, {"data": ["GET /books/22", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/21", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/20", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.3671875, 18.1884765625], "isController": false}, {"data": ["GET /books/27", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/26", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/25", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.3671875, 18.1884765625], "isController": false}, {"data": ["GET /books/24", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/29", 1, 0, 0.0, 7.0, 7, 7, 7.0, 7.0, 7.0, 7.0, 142.85714285714286, 30.13392857142857, 20.786830357142858], "isController": false}, {"data": ["GET /books/28", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/34", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.3671875, 18.1884765625], "isController": false}, {"data": ["GET /books/33", 1, 0, 0.0, 11.0, 11, 11, 11.0, 11.0, 11.0, 11.0, 90.9090909090909, 19.176136363636363, 13.227982954545455], "isController": false}, {"data": ["GET /books/32", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/31", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 21.09375, 14.55078125], "isController": false}, {"data": ["GET /books/38", 1, 0, 0.0, 7.0, 7, 7, 7.0, 7.0, 7.0, 7.0, 142.85714285714286, 30.13392857142857, 20.786830357142858], "isController": false}, {"data": ["GET /books/37", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.3671875, 18.1884765625], "isController": false}, {"data": ["GET /books/36", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 21.09375, 14.55078125], "isController": false}, {"data": ["GET /books/35", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/109", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.95703125, 73.2421875], "isController": false}, {"data": ["GET /books/30", 1, 0, 0.0, 6.0, 6, 6, 6.0, 6.0, 6.0, 6.0, 166.66666666666666, 35.15625, 24.251302083333332], "isController": false}, {"data": ["GET /books/102", 1, 0, 0.0, 103.0, 103, 103, 103.0, 103.0, 103.0, 103.0, 9.70873786407767, 2.057418082524272, 1.4221783980582525], "isController": false}, {"data": ["GET /books/101", 1, 0, 0.0, 106.0, 106, 106, 106.0, 106.0, 106.0, 106.0, 9.433962264150942, 1.9991892688679245, 1.381928066037736], "isController": false}, {"data": ["GET /books/104", 1, 0, 0.0, 21.0, 21, 21, 21.0, 21.0, 21.0, 21.0, 47.61904761904761, 10.091145833333332, 6.975446428571428], "isController": false}, {"data": ["GET /books/103", 1, 0, 0.0, 80.0, 80, 80, 80.0, 80.0, 80.0, 80.0, 12.5, 2.64892578125, 1.8310546875], "isController": false}, {"data": ["GET /books/106", 1, 0, 0.0, 15.0, 15, 15, 15.0, 15.0, 15.0, 15.0, 66.66666666666667, 14.127604166666668, 9.765625], "isController": false}, {"data": ["GET /books/105", 1, 0, 0.0, 11.0, 11, 11, 11.0, 11.0, 11.0, 11.0, 90.9090909090909, 19.264914772727273, 13.316761363636365], "isController": false}, {"data": ["GET /books/108", 1, 0, 0.0, 45.0, 45, 45, 45.0, 45.0, 45.0, 45.0, 22.22222222222222, 4.709201388888889, 3.2552083333333335], "isController": false}, {"data": ["GET /books/107", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.95703125, 73.2421875], "isController": false}, {"data": ["GET /books/39", 1, 0, 0.0, 12.0, 12, 12, 12.0, 12.0, 12.0, 12.0, 83.33333333333333, 17.578125, 12.125651041666666], "isController": false}, {"data": ["GET /books/100", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 211.9140625, 146.484375], "isController": false}, {"data": ["GET /books/45", 1, 0, 0.0, 7.0, 7, 7, 7.0, 7.0, 7.0, 7.0, 142.85714285714286, 30.13392857142857, 20.786830357142858], "isController": false}, {"data": ["GET /books/44", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.3671875, 18.1884765625], "isController": false}, {"data": ["GET /books", 150, 0, 0.0, 53.38, 1, 262, 43.0, 119.9, 151.4999999999999, 221.71000000000072, 2.8790786948176583, 1.3017709333013436, 0.4104936420345489], "isController": false}, {"data": ["GET /books/43", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/42", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/49", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/48", 1, 0, 0.0, 7.0, 7, 7, 7.0, 7.0, 7.0, 7.0, 142.85714285714286, 30.13392857142857, 20.786830357142858], "isController": false}, {"data": ["GET /books/47", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/46", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/41", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/40", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/150", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/56", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/55", 1, 0, 0.0, 65.0, 65, 65, 65.0, 65.0, 65.0, 65.0, 15.384615384615385, 3.2451923076923075, 2.238581730769231], "isController": false}, {"data": ["GET /books/54", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/53", 1, 0, 0.0, 6.0, 6, 6, 6.0, 6.0, 6.0, 6.0, 166.66666666666666, 35.15625, 24.251302083333332], "isController": false}, {"data": ["GET /books/1", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 208.0078125, 144.53125], "isController": false}, {"data": ["GET /books/59", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/58", 1, 0, 0.0, 81.0, 81, 81, 81.0, 81.0, 81.0, 81.0, 12.345679012345679, 2.6041666666666665, 1.79639274691358], "isController": false}, {"data": ["GET /books/57", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/4", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 208.0078125, 144.53125], "isController": false}, {"data": ["GET /books/5", 1, 0, 0.0, 7.0, 7, 7, 7.0, 7.0, 7.0, 7.0, 142.85714285714286, 29.715401785714285, 20.647321428571427], "isController": false}, {"data": ["GET /books/2", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 41.6015625, 28.90625], "isController": false}, {"data": ["GET /books/3", 1, 0, 0.0, 6.0, 6, 6, 6.0, 6.0, 6.0, 6.0, 166.66666666666666, 34.66796875, 24.088541666666668], "isController": false}, {"data": ["GET /books/8", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.0009765625, 18.06640625], "isController": false}, {"data": ["GET /books/52", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/9", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 208.0078125, 144.53125], "isController": false}, {"data": ["GET /books/51", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 21.09375, 14.55078125], "isController": false}, {"data": ["GET /books/6", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.001953125, 36.1328125], "isController": false}, {"data": ["GET /books/50", 1, 0, 0.0, 6.0, 6, 6, 6.0, 6.0, 6.0, 6.0, 166.66666666666666, 35.15625, 24.251302083333332], "isController": false}, {"data": ["GET /books/7", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.0009765625, 18.06640625], "isController": false}, {"data": ["GET /books/67", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/66", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/65", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.3671875, 18.1884765625], "isController": false}, {"data": ["GET /books/64", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/69", 1, 0, 0.0, 15.0, 15, 15, 15.0, 15.0, 15.0, 15.0, 66.66666666666667, 14.0625, 9.700520833333334], "isController": false}, {"data": ["GET /books/68", 1, 0, 0.0, 6.0, 6, 6, 6.0, 6.0, 6.0, 6.0, 166.66666666666666, 35.15625, 24.251302083333332], "isController": false}, {"data": ["GET /books/63", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/62", 1, 0, 0.0, 6.0, 6, 6, 6.0, 6.0, 6.0, 6.0, 166.66666666666666, 35.15625, 24.251302083333332], "isController": false}, {"data": ["GET /books/61", 1, 0, 0.0, 61.0, 61, 61, 61.0, 61.0, 61.0, 61.0, 16.393442622950822, 3.4579918032786887, 2.385373975409836], "isController": false}, {"data": ["GET /books/60", 1, 0, 0.0, 51.0, 51, 51, 51.0, 51.0, 51.0, 51.0, 19.607843137254903, 4.1360294117647065, 2.8530943627450984], "isController": false}, {"data": ["GET /books/135", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/134", 1, 0, 0.0, 42.0, 42, 42, 42.0, 42.0, 42.0, 42.0, 23.809523809523807, 5.068824404761904, 3.487723214285714], "isController": false}, {"data": ["GET /books/137", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.578125, 29.296875], "isController": false}, {"data": ["GET /books/136", 1, 0, 0.0, 13.0, 13, 13, 13.0, 13.0, 13.0, 13.0, 76.92307692307693, 16.376201923076923, 11.268028846153847], "isController": false}, {"data": ["GET /books/139", 1, 0, 0.0, 57.0, 57, 57, 57.0, 57.0, 57.0, 57.0, 17.543859649122805, 3.734923245614035, 2.5699013157894735], "isController": false}, {"data": ["GET /books/138", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/131", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.578125, 29.296875], "isController": false}, {"data": ["GET /books/130", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/133", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/132", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/78", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/77", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /loans/overdue", 150, 0, 0.0, 22731.813333333335, 17668, 27569, 22610.0, 25868.6, 26680.7, 27510.350000000002, 2.113688245075106, 43.978751708564666, 0.31787889623199844], "isController": false}, {"data": ["GET /books/76", 1, 0, 0.0, 39.0, 39, 39, 39.0, 39.0, 39.0, 39.0, 25.64102564102564, 5.408653846153846, 3.730969551282051], "isController": false}, {"data": ["GET /books/75", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/79", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/70", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/74", 1, 0, 0.0, 25.0, 25, 25, 25.0, 25.0, 25.0, 25.0, 40.0, 8.4375, 5.8203125], "isController": false}, {"data": ["GET /books/73", 1, 0, 0.0, 34.0, 34, 34, 34.0, 34.0, 34.0, 34.0, 29.41176470588235, 6.204044117647058, 4.279641544117647], "isController": false}, {"data": ["GET /books/72", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/71", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/146", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/145", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.578125, 29.296875], "isController": false}, {"data": ["GET /books/148", 1, 0, 0.0, 29.0, 29, 29, 29.0, 29.0, 29.0, 29.0, 34.48275862068965, 7.341056034482758, 5.051185344827586], "isController": false}, {"data": ["GET /books/147", 1, 0, 0.0, 78.0, 78, 78, 78.0, 78.0, 78.0, 78.0, 12.82051282051282, 2.7293669871794872, 1.8780048076923077], "isController": false}, {"data": ["GET /books/149", 1, 0, 0.0, 7.0, 7, 7, 7.0, 7.0, 7.0, 7.0, 142.85714285714286, 30.412946428571427, 20.926339285714285], "isController": false}, {"data": ["GET /books/140", 1, 0, 0.0, 35.0, 35, 35, 35.0, 35.0, 35.0, 35.0, 28.57142857142857, 6.082589285714285, 4.185267857142857], "isController": false}, {"data": ["GET /books/142", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/141", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/144", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/143", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.65451388888889, 16.276041666666668], "isController": false}, {"data": ["GET /books/89", 1, 0, 0.0, 15.0, 15, 15, 15.0, 15.0, 15.0, 15.0, 66.66666666666667, 14.0625, 9.700520833333334], "isController": false}, {"data": ["GET /books/88", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 21.09375, 14.55078125], "isController": false}, {"data": ["GET /members", 150, 0, 0.0, 284.22666666666663, 28, 925, 239.5, 573.0, 630.4999999999999, 817.9000000000019, 2.875766871165644, 22.42761155578988, 0.41563818059815955], "isController": false}, {"data": ["GET /books/87", 1, 0, 0.0, 19.0, 19, 19, 19.0, 19.0, 19.0, 19.0, 52.63157894736842, 11.101973684210527, 7.658305921052632], "isController": false}, {"data": ["GET /books/86", 1, 0, 0.0, 22.0, 22, 22, 22.0, 22.0, 22.0, 22.0, 45.45454545454545, 9.588068181818182, 6.6139914772727275], "isController": false}, {"data": ["GET /books/81", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 21.09375, 14.55078125], "isController": false}, {"data": ["GET /books/80", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/85", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/84", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/83", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/82", 1, 0, 0.0, 26.0, 26, 26, 26.0, 26.0, 26.0, 26.0, 38.46153846153847, 8.11298076923077, 5.5964543269230775], "isController": false}, {"data": ["GET /books/113", 1, 0, 0.0, 42.0, 42, 42, 42.0, 42.0, 42.0, 42.0, 23.809523809523807, 5.068824404761904, 3.487723214285714], "isController": false}, {"data": ["GET /books/112", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/115", 1, 0, 0.0, 54.0, 54, 54, 54.0, 54.0, 54.0, 54.0, 18.51851851851852, 3.9424189814814814, 2.712673611111111], "isController": false}, {"data": ["GET /books/114", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/117", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/116", 1, 0, 0.0, 142.0, 142, 142, 142.0, 142.0, 142.0, 142.0, 7.042253521126761, 1.499229753521127, 1.031580105633803], "isController": false}, {"data": ["GET /books/119", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/118", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.65451388888889, 16.276041666666668], "isController": false}, {"data": ["GET /books/111", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/110", 1, 0, 0.0, 31.0, 31, 31, 31.0, 31.0, 31.0, 31.0, 32.25806451612903, 6.867439516129032, 4.725302419354839], "isController": false}, {"data": ["GET /books/12", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/11", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/99", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/10", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/98", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/97", 1, 0, 0.0, 93.0, 93, 93, 93.0, 93.0, 93.0, 93.0, 10.752688172043012, 2.2681451612903225, 1.5646001344086022], "isController": false}, {"data": ["GET /books/16", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/15", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/14", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/13", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/92", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/91", 1, 0, 0.0, 25.0, 25, 25, 25.0, 25.0, 25.0, 25.0, 40.0, 8.4375, 5.8203125], "isController": false}, {"data": ["GET /books/90", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/96", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/95", 1, 0, 0.0, 82.0, 82, 82, 82.0, 82.0, 82.0, 82.0, 12.195121951219512, 2.5724085365853657, 1.7744855182926829], "isController": false}, {"data": ["GET /books/94", 1, 0, 0.0, 31.0, 31, 31, 31.0, 31.0, 31.0, 31.0, 32.25806451612903, 6.804435483870968, 4.693800403225806], "isController": false}, {"data": ["GET /books/93", 1, 0, 0.0, 92.0, 92, 92, 92.0, 92.0, 92.0, 92.0, 10.869565217391305, 2.2927989130434785, 1.5816066576086958], "isController": false}, {"data": ["GET /books/124", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/123", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/126", 1, 0, 0.0, 70.0, 70, 70, 70.0, 70.0, 70.0, 70.0, 14.285714285714285, 3.0412946428571423, 2.0926339285714284], "isController": false}, {"data": ["GET /books/125", 1, 0, 0.0, 75.0, 75, 75, 75.0, 75.0, 75.0, 75.0, 13.333333333333334, 2.838541666666667, 1.953125], "isController": false}, {"data": ["GET /books/128", 1, 0, 0.0, 16.0, 16, 16, 16.0, 16.0, 16.0, 16.0, 62.5, 13.3056640625, 9.1552734375], "isController": false}, {"data": ["GET /books/127", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/129", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/19", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 21.09375, 14.55078125], "isController": false}, {"data": ["GET /books/18", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/17", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/120", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/122", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/121", 1, 0, 0.0, 48.0, 48, 48, 48.0, 48.0, 48.0, 48.0, 20.833333333333332, 4.435221354166667, 3.0517578125], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 600, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
