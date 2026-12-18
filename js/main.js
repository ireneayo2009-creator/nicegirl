
var sections = ["frozen", "fruits", "smoothie", "matcha", "tea"];


function showType(type) {
  for (var i = 0; i < sections.length; i++) {
    var box = document.getElementById(sections[i]);
    if (type == "all" || type == sections[i]) {
      box.style.display = "block";
    } else {
      box.style.display = "none";
    }
  }
}


document.getElementById("btn-all").addEventListener("click", function() { showType("all"); });
document.getElementById("btn-frozen").addEventListener("click", function() { showType("frozen"); });
document.getElementById("btn-fruits").addEventListener("click", function() { showType("fruits"); });
document.getElementById("btn-smoothie").addEventListener("click", function() { showType("smoothie"); });
document.getElementById("btn-matcha").addEventListener("click", function() { showType("matcha"); });
document.getElementById("btn-tea").addEventListener("click", function() { showType("tea"); });
