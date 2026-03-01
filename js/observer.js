function Observer() {
    var observer = {};
    var viewList = [];
	
    observer.addView = function(view) {
        viewList.push(view);
    }
    observer.fireEvent = function(message, data, from) {
        viewList.forEach(function(view) {
            if (view.hasOwnProperty('onMessage')) {
                view.onMessage(message, data, from);
            }
        })
    }
    return observer;
}

var obs = Observer();
var view1 = View1(obs);
var view2 = View2(obs);
var river = River(obs);
var river2 = River2(obs);
var bubble = Bubble(obs);