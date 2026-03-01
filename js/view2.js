function View2(Observer) {
    var view2 = {};

    var $bmDiv = $("#view2");
    var margin = {top: 10, right: 10, bottom: 10, left: 10};
    var width = $bmDiv.width(), height = $bmDiv.height();
    var graphWidth = width - margin.left - margin.right, 
        graphHeight = height - margin.top - margin.bottom;
    
    var svg = d3.select("#view2")
        .append("svg")
        .attr("width", width)
        .attr("height", height)
        .attr("class", "view2_svg");
    
    var svg_g = svg.append("g")
        .attr("width", graphWidth)
        .attr("height", graphHeight)
        .attr("class", "view2_svg_g")
        .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

    svg_g.append("rect")
        .attr("id", "special_rect")
        .attr("x", graphWidth / 2 - 50)
        .attr("y", graphHeight / 2 - 20)
        .attr("width", "100px")
        .attr("height", "40px")
        .attr("fill", "gray")
        .attr("opacity", 1)
        .on("click", function(d, i){
            let obj = {};
            // 随机获取，1：日期，0：时间
            obj.flag = JSON.stringify((Math.random() > 0.5) ? 1 : 0);

            // 从服务器中获取消息
            $.ajax({
                type: 'GET',
                url: 'GetTime',
                data: obj,
                dataType: 'json',
                success: function(evt_data) {
                    $("#special_text").text(evt_data.data);
                },
                error: function(jqXHR) {
                    console.log('post error!!', jqXHR);
                },
            });
        });

    svg_g.append('text')
        .attr("id", "special_text")
        .attr("x", graphWidth / 2)
        .attr("y", graphHeight / 2)
        .attr("text-anchor", "middle")
        .attr("dominant-baseline", "middle")
        .style('font-size', 16)
        .style('fill', 'white')
        .text("初始");

    // Response
    view2.onMessage = function(message, data, from){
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

    Observer.addView(view2);
    return view2;
}