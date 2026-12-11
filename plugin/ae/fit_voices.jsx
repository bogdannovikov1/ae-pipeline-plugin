// Stretches voice layers to their files: a retake can be longer than the take the scene was built with.
// Automation sets $.global.FIT_COMP to the composition name.

#include "lib/timeline.jsxinc"

(function () {
    var comp = Timeline.findLatestComp($.global.FIT_COMP);
    var fixed = [];
    for (var i = 1; i <= comp.numLayers; i++) {
        var layer = comp.layer(i);
        if (/^voice(_\d+)?$/.test(layer.name) && layer.source && layer.source.duration) {
            var end = layer.startTime + layer.source.duration;
            if (Math.abs(layer.outPoint - end) > comp.frameDuration / 2) {
                fixed.push(layer.name + " " + layer.outPoint.toFixed(3) + " -> " + end.toFixed(3));
                layer.outPoint = end;
            }
        }
    }
    $.global.AE_RESULT = fixed.length ? "Исправлено: " + fixed.join("; ") : "Слои голоса совпадают с файлами";
})();
