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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.73, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "GET /books/23"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/22"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/21"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/20"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/27"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/26"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/25"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/24"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/29"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/28"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/34"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/33"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/32"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/31"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/38"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/37"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/36"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/35"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/109"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/30"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/102"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/101"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/104"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/103"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/106"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/105"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/108"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/107"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/39"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/100"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/45"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/44"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/43"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/42"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/49"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/48"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/47"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/46"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/41"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/40"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/150"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/56"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/55"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/54"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/53"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/1"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/59"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/58"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/57"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/4"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/5"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/2"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/3"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/8"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/52"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/9"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/51"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/6"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/50"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/7"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/67"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/66"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/65"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/64"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/69"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/68"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/63"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/62"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/61"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/60"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/135"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/134"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/137"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/136"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/139"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/138"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/131"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/130"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/133"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/132"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/78"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/77"], "isController": false}, {"data": [0.0, 500, 1500, "GET /loans/overdue"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/76"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/75"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/79"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/70"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/74"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/73"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/72"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/71"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/146"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/145"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/148"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/147"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/149"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/140"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/142"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/141"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/144"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/143"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/89"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/88"], "isController": false}, {"data": [0.92, 500, 1500, "GET /members"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/87"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/86"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/81"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/80"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/85"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/84"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/83"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/82"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/113"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/112"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/115"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/114"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/117"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/116"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/119"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/118"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/111"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/110"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/12"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/11"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/99"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/10"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/98"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/97"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/16"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/15"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/14"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/13"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/92"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/91"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/90"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/96"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/95"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/94"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/93"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/124"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/123"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/126"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/125"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/128"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/127"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/129"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/19"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/18"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/17"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/120"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/122"], "isController": false}, {"data": [1.0, 500, 1500, "GET /books/121"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 600, 0, 0.0, 6101.336666666666, 0, 31232, 139.5, 24111.499999999996, 26485.3, 29254.75, 8.008756240155904, 58.60202727899169, 1.167839337675859], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["GET /books/23", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/22", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 21.09375, 14.55078125], "isController": false}, {"data": ["GET /books/21", 1, 0, 0.0, 12.0, 12, 12, 12.0, 12.0, 12.0, 12.0, 83.33333333333333, 17.578125, 12.125651041666666], "isController": false}, {"data": ["GET /books/20", 1, 0, 0.0, 19.0, 19, 19, 19.0, 19.0, 19.0, 19.0, 52.63157894736842, 11.101973684210527, 7.658305921052632], "isController": false}, {"data": ["GET /books/27", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/26", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/25", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/24", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/29", 1, 0, 0.0, 13.0, 13, 13, 13.0, 13.0, 13.0, 13.0, 76.92307692307693, 16.22596153846154, 11.192908653846155], "isController": false}, {"data": ["GET /books/28", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/34", 1, 0, 0.0, 11.0, 11, 11, 11.0, 11.0, 11.0, 11.0, 90.9090909090909, 19.176136363636363, 13.227982954545455], "isController": false}, {"data": ["GET /books/33", 1, 0, 0.0, 7.0, 7, 7, 7.0, 7.0, 7.0, 7.0, 142.85714285714286, 30.13392857142857, 20.786830357142858], "isController": false}, {"data": ["GET /books/32", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.3671875, 18.1884765625], "isController": false}, {"data": ["GET /books/31", 1, 0, 0.0, 6.0, 6, 6, 6.0, 6.0, 6.0, 6.0, 166.66666666666666, 35.15625, 24.251302083333332], "isController": false}, {"data": ["GET /books/38", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/37", 1, 0, 0.0, 11.0, 11, 11, 11.0, 11.0, 11.0, 11.0, 90.9090909090909, 19.176136363636363, 13.227982954545455], "isController": false}, {"data": ["GET /books/36", 1, 0, 0.0, 14.0, 14, 14, 14.0, 14.0, 14.0, 14.0, 71.42857142857143, 15.066964285714285, 10.393415178571429], "isController": false}, {"data": ["GET /books/35", 1, 0, 0.0, 6.0, 6, 6, 6.0, 6.0, 6.0, 6.0, 166.66666666666666, 35.15625, 24.251302083333332], "isController": false}, {"data": ["GET /books/109", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.546006944444446, 16.276041666666668], "isController": false}, {"data": ["GET /books/30", 1, 0, 0.0, 11.0, 11, 11, 11.0, 11.0, 11.0, 11.0, 90.9090909090909, 19.176136363636363, 13.227982954545455], "isController": false}, {"data": ["GET /books/102", 1, 0, 0.0, 53.0, 53, 53, 53.0, 53.0, 53.0, 53.0, 18.867924528301884, 3.998378537735849, 2.763856132075472], "isController": false}, {"data": ["GET /books/101", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 21.19140625, 14.6484375], "isController": false}, {"data": ["GET /books/104", 1, 0, 0.0, 7.0, 7, 7, 7.0, 7.0, 7.0, 7.0, 142.85714285714286, 30.2734375, 20.926339285714285], "isController": false}, {"data": ["GET /books/103", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 211.9140625, 146.484375], "isController": false}, {"data": ["GET /books/106", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 211.9140625, 146.484375], "isController": false}, {"data": ["GET /books/105", 1, 0, 0.0, 42.0, 42, 42, 42.0, 42.0, 42.0, 42.0, 23.809523809523807, 5.045572916666666, 3.487723214285714], "isController": false}, {"data": ["GET /books/108", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.4892578125, 18.310546875], "isController": false}, {"data": ["GET /books/107", 1, 0, 0.0, 16.0, 16, 16, 16.0, 16.0, 16.0, 16.0, 62.5, 13.24462890625, 9.1552734375], "isController": false}, {"data": ["GET /books/39", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/100", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 211.9140625, 146.484375], "isController": false}, {"data": ["GET /books/45", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/44", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books", 150, 0, 0.0, 60.98666666666668, 2, 310, 46.5, 136.20000000000005, 174.89999999999998, 261.55000000000086, 2.703433360367667, 1.2223531697756151, 0.38545045958367125], "isController": false}, {"data": ["GET /books/43", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/42", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/49", 1, 0, 0.0, 12.0, 12, 12, 12.0, 12.0, 12.0, 12.0, 83.33333333333333, 17.578125, 12.125651041666666], "isController": false}, {"data": ["GET /books/48", 1, 0, 0.0, 12.0, 12, 12, 12.0, 12.0, 12.0, 12.0, 83.33333333333333, 17.578125, 12.125651041666666], "isController": false}, {"data": ["GET /books/47", 1, 0, 0.0, 7.0, 7, 7, 7.0, 7.0, 7.0, 7.0, 142.85714285714286, 30.13392857142857, 20.786830357142858], "isController": false}, {"data": ["GET /books/46", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/41", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 21.09375, 14.55078125], "isController": false}, {"data": ["GET /books/40", 1, 0, 0.0, 4.0, 4, 4, 4.0, 4.0, 4.0, 4.0, 250.0, 52.734375, 36.376953125], "isController": false}, {"data": ["GET /books/150", 1, 0, 0.0, 49.0, 49, 49, 49.0, 49.0, 49.0, 49.0, 20.408163265306122, 4.344706632653061, 2.9894770408163263], "isController": false}, {"data": ["GET /books/56", 1, 0, 0.0, 20.0, 20, 20, 20.0, 20.0, 20.0, 20.0, 50.0, 10.546875, 7.275390625], "isController": false}, {"data": ["GET /books/55", 1, 0, 0.0, 69.0, 69, 69, 69.0, 69.0, 69.0, 69.0, 14.492753623188406, 3.057065217391304, 2.1088088768115942], "isController": false}, {"data": ["GET /books/54", 1, 0, 0.0, 111.0, 111, 111, 111.0, 111.0, 111.0, 111.0, 9.00900900900901, 1.9003378378378377, 1.3108811936936937], "isController": false}, {"data": ["GET /books/53", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/1", 1, 0, 0.0, 17.0, 17, 17, 17.0, 17.0, 17.0, 17.0, 58.8235294117647, 12.235753676470587, 8.501838235294118], "isController": false}, {"data": ["GET /books/59", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/58", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/57", 1, 0, 0.0, 14.0, 14, 14, 14.0, 14.0, 14.0, 14.0, 71.42857142857143, 15.066964285714285, 10.393415178571429], "isController": false}, {"data": ["GET /books/4", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 41.6015625, 28.90625], "isController": false}, {"data": ["GET /books/5", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 20.80078125, 14.453125], "isController": false}, {"data": ["GET /books/2", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 20.80078125, 14.453125], "isController": false}, {"data": ["GET /books/3", 1, 0, 0.0, 20.0, 20, 20, 20.0, 20.0, 20.0, 20.0, 50.0, 10.400390625, 7.2265625], "isController": false}, {"data": ["GET /books/8", 1, 0, 0.0, 10.0, 10, 10, 10.0, 10.0, 10.0, 10.0, 100.0, 20.80078125, 14.453125], "isController": false}, {"data": ["GET /books/52", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.3671875, 18.1884765625], "isController": false}, {"data": ["GET /books/9", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 208.0078125, 144.53125], "isController": false}, {"data": ["GET /books/51", 1, 0, 0.0, 83.0, 83, 83, 83.0, 83.0, 83.0, 83.0, 12.048192771084338, 2.541415662650602, 1.753106174698795], "isController": false}, {"data": ["GET /books/6", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 41.6015625, 28.90625], "isController": false}, {"data": ["GET /books/50", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/7", 1, 0, 0.0, 13.0, 13, 13, 13.0, 13.0, 13.0, 13.0, 76.92307692307693, 16.000600961538463, 11.117788461538462], "isController": false}, {"data": ["GET /books/67", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/66", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/65", 1, 0, 0.0, 148.0, 148, 148, 148.0, 148.0, 148.0, 148.0, 6.756756756756757, 1.4252533783783785, 0.9831608952702703], "isController": false}, {"data": ["GET /books/64", 1, 0, 0.0, 23.0, 23, 23, 23.0, 23.0, 23.0, 23.0, 43.47826086956522, 9.171195652173914, 6.326426630434783], "isController": false}, {"data": ["GET /books/69", 1, 0, 0.0, 18.0, 18, 18, 18.0, 18.0, 18.0, 18.0, 55.55555555555555, 11.71875, 8.083767361111112], "isController": false}, {"data": ["GET /books/68", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/63", 1, 0, 0.0, 151.0, 151, 151, 151.0, 151.0, 151.0, 151.0, 6.622516556291391, 1.3969370860927153, 0.9636278973509934], "isController": false}, {"data": ["GET /books/62", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/61", 1, 0, 0.0, 28.0, 28, 28, 28.0, 28.0, 28.0, 28.0, 35.714285714285715, 7.533482142857142, 5.196707589285714], "isController": false}, {"data": ["GET /books/60", 1, 0, 0.0, 16.0, 16, 16, 16.0, 16.0, 16.0, 16.0, 62.5, 13.18359375, 9.09423828125], "isController": false}, {"data": ["GET /books/135", 1, 0, 0.0, 89.0, 89, 89, 89.0, 89.0, 89.0, 89.0, 11.235955056179774, 2.3920294943820224, 1.6458918539325844], "isController": false}, {"data": ["GET /books/134", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/137", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/136", 1, 0, 0.0, 191.0, 191, 191, 191.0, 191.0, 191.0, 191.0, 5.235602094240838, 1.1146106020942408, 0.7669339005235603], "isController": false}, {"data": ["GET /books/139", 1, 0, 0.0, 0.0, 0, 0, 0.0, 0.0, 0.0, 0.0, Infinity, Infinity, Infinity], "isController": false}, {"data": ["GET /books/138", 1, 0, 0.0, 18.0, 18, 18, 18.0, 18.0, 18.0, 18.0, 55.55555555555555, 11.827256944444445, 8.138020833333334], "isController": false}, {"data": ["GET /books/131", 1, 0, 0.0, 32.0, 32, 32, 32.0, 32.0, 32.0, 32.0, 31.25, 6.65283203125, 4.57763671875], "isController": false}, {"data": ["GET /books/130", 1, 0, 0.0, 91.0, 91, 91, 91.0, 91.0, 91.0, 91.0, 10.989010989010989, 2.3394574175824174, 1.6097184065934067], "isController": false}, {"data": ["GET /books/133", 1, 0, 0.0, 13.0, 13, 13, 13.0, 13.0, 13.0, 13.0, 76.92307692307693, 16.376201923076923, 11.268028846153847], "isController": false}, {"data": ["GET /books/132", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.96354166666667, 48.828125], "isController": false}, {"data": ["GET /books/78", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/77", 1, 0, 0.0, 8.0, 8, 8, 8.0, 8.0, 8.0, 8.0, 125.0, 26.3671875, 18.1884765625], "isController": false}, {"data": ["GET /loans/overdue", 150, 0, 0.0, 23981.41333333334, 18952, 31232, 23417.0, 28092.3, 29047.949999999997, 31058.090000000004, 2.006393707949332, 41.74631283356295, 0.3017428037345675], "isController": false}, {"data": ["GET /books/76", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/75", 1, 0, 0.0, 56.0, 56, 56, 56.0, 56.0, 56.0, 56.0, 17.857142857142858, 3.766741071428571, 2.598353794642857], "isController": false}, {"data": ["GET /books/79", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/70", 1, 0, 0.0, 20.0, 20, 20, 20.0, 20.0, 20.0, 20.0, 50.0, 10.546875, 7.275390625], "isController": false}, {"data": ["GET /books/74", 1, 0, 0.0, 51.0, 51, 51, 51.0, 51.0, 51.0, 51.0, 19.607843137254903, 4.1360294117647065, 2.8530943627450984], "isController": false}, {"data": ["GET /books/73", 1, 0, 0.0, 129.0, 129, 129, 129.0, 129.0, 129.0, 129.0, 7.751937984496124, 1.635174418604651, 1.12796753875969], "isController": false}, {"data": ["GET /books/72", 1, 0, 0.0, 3.0, 3, 3, 3.0, 3.0, 3.0, 3.0, 333.3333333333333, 70.3125, 48.502604166666664], "isController": false}, {"data": ["GET /books/71", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/146", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/145", 1, 0, 0.0, 120.0, 120, 120, 120.0, 120.0, 120.0, 120.0, 8.333333333333334, 1.7740885416666667, 1.220703125], "isController": false}, {"data": ["GET /books/148", 1, 0, 0.0, 65.0, 65, 65, 65.0, 65.0, 65.0, 65.0, 15.384615384615385, 3.2752403846153846, 2.253605769230769], "isController": false}, {"data": ["GET /books/147", 1, 0, 0.0, 19.0, 19, 19, 19.0, 19.0, 19.0, 19.0, 52.63157894736842, 11.204769736842106, 7.709703947368421], "isController": false}, {"data": ["GET /books/149", 1, 0, 0.0, 104.0, 104, 104, 104.0, 104.0, 104.0, 104.0, 9.615384615384617, 2.0470252403846154, 1.4085036057692308], "isController": false}, {"data": ["GET /books/140", 1, 0, 0.0, 68.0, 68, 68, 68.0, 68.0, 68.0, 68.0, 14.705882352941176, 3.1307444852941173, 2.1541819852941173], "isController": false}, {"data": ["GET /books/142", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.65451388888889, 16.276041666666668], "isController": false}, {"data": ["GET /books/141", 1, 0, 0.0, 12.0, 12, 12, 12.0, 12.0, 12.0, 12.0, 83.33333333333333, 17.740885416666668, 12.20703125], "isController": false}, {"data": ["GET /books/144", 1, 0, 0.0, 65.0, 65, 65, 65.0, 65.0, 65.0, 65.0, 15.384615384615385, 3.2752403846153846, 2.253605769230769], "isController": false}, {"data": ["GET /books/143", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.65451388888889, 16.276041666666668], "isController": false}, {"data": ["GET /books/89", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/88", 1, 0, 0.0, 38.0, 38, 38, 38.0, 38.0, 38.0, 38.0, 26.31578947368421, 5.550986842105264, 3.829152960526316], "isController": false}, {"data": ["GET /members", 150, 0, 0.0, 339.98, 9, 1095, 307.5, 588.3000000000001, 737.9999999999991, 1024.6200000000013, 2.684467670061027, 20.935701965925155, 0.3879894679385078], "isController": false}, {"data": ["GET /books/87", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/86", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/81", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/80", 1, 0, 0.0, 44.0, 44, 44, 44.0, 44.0, 44.0, 44.0, 22.727272727272727, 4.794034090909091, 3.3069957386363638], "isController": false}, {"data": ["GET /books/85", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/84", 1, 0, 0.0, 97.0, 97, 97, 97.0, 97.0, 97.0, 97.0, 10.309278350515465, 2.1746134020618557, 1.5000805412371134], "isController": false}, {"data": ["GET /books/83", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/82", 1, 0, 0.0, 47.0, 47, 47, 47.0, 47.0, 47.0, 47.0, 21.27659574468085, 4.488031914893617, 3.095910904255319], "isController": false}, {"data": ["GET /books/113", 1, 0, 0.0, 40.0, 40, 40, 40.0, 40.0, 40.0, 40.0, 25.0, 5.322265625, 3.662109375], "isController": false}, {"data": ["GET /books/112", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/115", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/114", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/117", 1, 0, 0.0, 60.0, 60, 60, 60.0, 60.0, 60.0, 60.0, 16.666666666666668, 3.5481770833333335, 2.44140625], "isController": false}, {"data": ["GET /books/116", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/119", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/118", 1, 0, 0.0, 19.0, 19, 19, 19.0, 19.0, 19.0, 19.0, 52.63157894736842, 11.204769736842106, 7.709703947368421], "isController": false}, {"data": ["GET /books/111", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/110", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/12", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/11", 1, 0, 0.0, 20.0, 20, 20, 20.0, 20.0, 20.0, 20.0, 50.0, 10.546875, 7.275390625], "isController": false}, {"data": ["GET /books/99", 1, 0, 0.0, 27.0, 27, 27, 27.0, 27.0, 27.0, 27.0, 37.03703703703704, 7.8125, 5.3891782407407405], "isController": false}, {"data": ["GET /books/10", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/98", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 105.46875, 72.75390625], "isController": false}, {"data": ["GET /books/97", 1, 0, 0.0, 26.0, 26, 26, 26.0, 26.0, 26.0, 26.0, 38.46153846153847, 8.11298076923077, 5.5964543269230775], "isController": false}, {"data": ["GET /books/16", 1, 0, 0.0, 11.0, 11, 11, 11.0, 11.0, 11.0, 11.0, 90.9090909090909, 19.176136363636363, 13.227982954545455], "isController": false}, {"data": ["GET /books/15", 1, 0, 0.0, 6.0, 6, 6, 6.0, 6.0, 6.0, 6.0, 166.66666666666666, 35.15625, 24.251302083333332], "isController": false}, {"data": ["GET /books/14", 1, 0, 0.0, 12.0, 12, 12, 12.0, 12.0, 12.0, 12.0, 83.33333333333333, 17.578125, 12.125651041666666], "isController": false}, {"data": ["GET /books/13", 1, 0, 0.0, 9.0, 9, 9, 9.0, 9.0, 9.0, 9.0, 111.1111111111111, 23.4375, 16.167534722222225], "isController": false}, {"data": ["GET /books/92", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/91", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/90", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 210.9375, 145.5078125], "isController": false}, {"data": ["GET /books/96", 1, 0, 0.0, 15.0, 15, 15, 15.0, 15.0, 15.0, 15.0, 66.66666666666667, 14.0625, 9.700520833333334], "isController": false}, {"data": ["GET /books/95", 1, 0, 0.0, 14.0, 14, 14, 14.0, 14.0, 14.0, 14.0, 71.42857142857143, 15.066964285714285, 10.393415178571429], "isController": false}, {"data": ["GET /books/94", 1, 0, 0.0, 140.0, 140, 140, 140.0, 140.0, 140.0, 140.0, 7.142857142857142, 1.5066964285714284, 1.0393415178571428], "isController": false}, {"data": ["GET /books/93", 1, 0, 0.0, 14.0, 14, 14, 14.0, 14.0, 14.0, 14.0, 71.42857142857143, 15.066964285714285, 10.393415178571429], "isController": false}, {"data": ["GET /books/124", 1, 0, 0.0, 41.0, 41, 41, 41.0, 41.0, 41.0, 41.0, 24.390243902439025, 5.192454268292683, 3.5727896341463414], "isController": false}, {"data": ["GET /books/123", 1, 0, 0.0, 118.0, 118, 118, 118.0, 118.0, 118.0, 118.0, 8.474576271186441, 1.804157838983051, 1.2413930084745763], "isController": false}, {"data": ["GET /books/126", 1, 0, 0.0, 22.0, 22, 22, 22.0, 22.0, 22.0, 22.0, 45.45454545454545, 9.676846590909092, 6.6583806818181825], "isController": false}, {"data": ["GET /books/125", 1, 0, 0.0, 43.0, 43, 43, 43.0, 43.0, 43.0, 43.0, 23.25581395348837, 4.950944767441861, 3.4066133720930236], "isController": false}, {"data": ["GET /books/128", 1, 0, 0.0, 32.0, 32, 32, 32.0, 32.0, 32.0, 32.0, 31.25, 6.65283203125, 4.57763671875], "isController": false}, {"data": ["GET /books/127", 1, 0, 0.0, 22.0, 22, 22, 22.0, 22.0, 22.0, 22.0, 45.45454545454545, 9.676846590909092, 6.6583806818181825], "isController": false}, {"data": ["GET /books/129", 1, 0, 0.0, 2.0, 2, 2, 2.0, 2.0, 2.0, 2.0, 500.0, 106.4453125, 73.2421875], "isController": false}, {"data": ["GET /books/19", 1, 0, 0.0, 0.0, 0, 0, 0.0, 0.0, 0.0, 0.0, Infinity, Infinity, Infinity], "isController": false}, {"data": ["GET /books/18", 1, 0, 0.0, 5.0, 5, 5, 5.0, 5.0, 5.0, 5.0, 200.0, 42.1875, 29.1015625], "isController": false}, {"data": ["GET /books/17", 1, 0, 0.0, 6.0, 6, 6, 6.0, 6.0, 6.0, 6.0, 166.66666666666666, 35.15625, 24.251302083333332], "isController": false}, {"data": ["GET /books/120", 1, 0, 0.0, 65.0, 65, 65, 65.0, 65.0, 65.0, 65.0, 15.384615384615385, 3.2752403846153846, 2.253605769230769], "isController": false}, {"data": ["GET /books/122", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}, {"data": ["GET /books/121", 1, 0, 0.0, 1.0, 1, 1, 1.0, 1.0, 1.0, 1.0, 1000.0, 212.890625, 146.484375], "isController": false}]}, function(index, item){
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
