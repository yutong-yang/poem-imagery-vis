function River(Observer) {
    var river = {};

    var $bmDiv = $("#river");
    var margin = {top: 10, right: 30, bottom: 30, left: 30};
    var width = $bmDiv.width(), height = $bmDiv.height();
    var graphWidth = width - margin.left - margin.right, 
        graphHeight = height - margin.top - margin.bottom;
    
    var svg = d3.select("#river")
        .append("svg")
        .attr("width", width)
        .attr("height", height)
        .attr("class", "river_svg");
    
    var svg_g = svg.append("g")
        .attr("width", graphWidth)
        .attr("height", graphHeight)
        .attr("class", "river_svg_g")
        .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

    // const KEYS = [
    //     "Counter-Strike: Global Offensive", "Dota 2", "PLAYERUNKNOWN'S BATTLEGROUNDS", "Apex Legends",
    //     "Tom Clancy's Rainbow Six Siege", "Cyberpunk 2077", "Sekiro: Shadows Die Twice"
    // ]
    const KEYS = [
        "喜","悲","惧","思"
    ]
    const trykeys = ["food","transportation","education","house","clothes"]
    const colors = ["#008B84","#994E95","#CC503E","#EDAD08","#0F8554","#5F4690","#1D6996"] //"#f8d764"
    const stack = d3.stack()
                    .keys(KEYS)
                    // .order(d3.stackOrderInsideOut)
                    // .offset(d3.stackOffsetWiggle);
    const xScale = d3.scaleTime();
    const yScale = d3.scaleLinear();
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;
    // const g = svg_g.append('g').attr('id', 'maingroup')
    // .attr('transform', `translate(${margin.left}, ${margin.top})`);
    const color = d3.scaleOrdinal(colors);
    const area = d3.area().x(d => xScale(d.data.ym)).y1(d => yScale(d[1])).y0(d => yScale(d[0])).curve(d3.curveCardinal.tension(0.5));
    const stackData = [];

    d3.csv('./data/SteamChartstry2.csv').then(async data => {
    d3.csv('./data/tryriver.csv').then(async trydata => {
        // transfer .year and .month to Date Objects in javascript, based on moment.js;

        data = data.filter( d => +(d.year) <= 2021 );
        data.forEach( d => {
            d.ymstring = moment().year(d.year).month(d.month).format('YYYY-MM')
            d.ym = new Date(d.ymstring);
            d.avg = +(d.avg);
        });
        const alldates = Array.from(new Set(data.map(d => d.ymstring)));
        alldates.sort((a,b) => {
            return new Date(a) - new Date(b);
        })
        alldates.forEach(d => {
            let newItem = {'ym': new Date(d)};
            KEYS.forEach( k => {
                newItem[k] = data.find( datum => datum.ymstring === d && datum.gamename === k );
                if(!newItem[k]){
                    newItem[k] = 0;
                }else{
                    newItem[k] = newItem[k].avg;
                }
            });
            stackData.push(newItem);
        });
        const stackedData = stack(stackData);
        const trystack = stack(trydata);



        // setting scales;
        yScale
            .domain([0, d3.max(stackedData, item1 => d3.max(item1, item2 => item2[1]))])
            .range([innerHeight, 0])
            .nice();
        xScale.domain(d3.extent(alldates.map(d => new Date(d)))).range([0, innerWidth]);
        color.domain(KEYS);

        // drawing axes;
        let yAxis = d3.axisLeft(yScale);
        let xAxis = d3.axisBottom(xScale);
        svg_g.append('g').attr('id', 'yaxis').call(yAxis);
        svg_g.append('g').attr('id', 'xaxis').call(xAxis).attr('transform', `translate(0, ${innerHeight})`);

        // define an area generator;
        let area = d3.area()
            .x(d => xScale(d.data.ym))
            .y1(d => yScale(d[1]))
            .y0(d => yScale(d[0]))
            .curve(d3.curveCardinal.tension(0.5));

        // data-join;
        svg_g.selectAll('.riverPath')
            .data(stackedData, d => d.key)
            .join('path')
            .attr('class', 'riverPath')
            .attr('d', area)
            .attr('fill', d => color(d.key));

        function update(data) {

  // Create the X axis:
    xScale.domain(d3.extent(alldates.map(d => new Date(d))));
  x.domain([0, d3.max(data, function(d) { return d.ser1 }) ]);
  svg.selectAll(".myXaxis").transition()
    .duration(3000)
    .call(xAxis);

  // create the Y axis
  y.domain([0, d3.max(data, function(d) { return d.ser2  }) ]);
  svg.selectAll(".myYaxis")
    .transition()
    .duration(3000)
    .call(yAxis);

  // Create a update selection: bind to the new data
  var u = svg.selectAll(".lineTest")
    .data([data], function(d){ return d.ser1 });

  // Updata the line
  u
    .enter()
    .append("path")
    .attr("class","lineTest")
    .merge(u)
    .transition()
    .duration(3000)
    .attr("d", d3.line()
      .x(function(d) { return x(d.ser1); })
      .y(function(d) { return y(d.ser2); }))
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 2.5)
}
    });
    })





    // svg_g.append("rect")
    //     .attr("id", "special_rect")
    //     .attr("x", graphWidth / 2 - 50)
    //     .attr("y", graphHeight / 2 - 20)
    //     .attr("width", "100px")
    //     .attr("height", "40px")
    //     .attr("fill", "gray")
    //     .attr("opacity", 1)
    //     .on("click", function(d, i){
    //         let obj = {};
    //         // 随机获取，1：日期，0：时间
    //         obj.flag = JSON.stringify((Math.random() > 0.5) ? 1 : 0);
    //
    //         // 从服务器中获取消息
    //         $.ajax({
    //             type: 'GET',
    //             url: 'GetTime',
    //             data: obj,
    //             dataType: 'json',
    //             success: function(evt_data) {
    //                 $("#special_text").text(evt_data.data);
    //             },
    //             error: function(jqXHR) {
    //                 console.log('post error!!', jqXHR);
    //             },
    //         });
    //     });
    //
    // svg_g.append('text')
    //     .attr("id", "special_text")
    //     .attr("x", graphWidth / 2)
    //     .attr("y", graphHeight / 2)
    //     .attr("text-anchor", "middle")
    //     .attr("dominant-baseline", "middle")
    //     .style('font-size', 16)
    //     .style('fill', 'white')
    //     .text("初始");

    // Response
    river.onMessage = function(message, data, from){
        if(message == "show_hide_rect"){
            if(from == View1){
                if($("#special_rect").css("opacity") == 0) {
                    $("#special_rect").css("opacity", 1);
                } else {
                    $("#special_rect").css("opacity", 0);
                }
            }
        }
    }

    Observer.addView(river);
    return river;
}