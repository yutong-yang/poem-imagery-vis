function View1(Observer) {
    var view1 = {};

    var $bmDiv = $("#view1");
    var margin = {top: 10, right: 10, bottom: 10, left: 10};
    var width = $bmDiv.width(), height = $bmDiv.height();
    var graphWidth = width - margin.left - margin.right, 
        graphHeight = height - margin.top - margin.bottom;
    
    var svg = d3.select("#view1")
        .append("svg")
        .attr("width", width)
        .attr("height", height)
        .attr("class", "view1_svg");
    
    var svg_g = svg.append("g")
        .attr("width", graphWidth)
        .attr("height", graphHeight)
        .attr("class", "view1_svg_g")
        .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

    svg_g.append("circle")
        .attr("cx", graphWidth / 2)
        .attr("cy", graphHeight / 2)
        .attr("r", "30px")
        .attr("fill", "#8FBC8F")
        .on("click", function(d, i){
            // 点击以隐藏/显示矩形
            Observer.fireEvent("show_hide_rect", "none", View1);
        });

    // Response
    view1.onMessage = function(message, data, from){

    }

    Observer.addView(view1);
    return view1;
}