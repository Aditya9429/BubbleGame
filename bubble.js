var timer = 60;

var score = 0;
var hitrn= 0;
function increaseScore() {
    score += 10;
    document.querySelector(".score").textContent = score;
}
function getNewHit() {
    hitrn = Math.floor(Math.random() * 10);
    document.querySelector(".hit").textContent = hitrn;
}
function bubble() {
    var clutter = "";

    for (var i = 1; i <= 60; i++) {
        var number = Math.floor(Math.random() * 10)
        clutter += `<div class="bubble">${number}</div>`;
    }

    document.querySelector("#pbtm").innerHTML = clutter;
}
function runtime() {
    var timeprint = setInterval(function () {
        if (timer > 0) {
            timer--;
            document.querySelector(".sec").textContent = timer;
        }
        else {
            clearInterval(timeprint);
        }
    }, 1000);
}

var bottom = document.querySelector("#pbtm")
bottom.addEventListener("click", function (dets) {
  var clickNum=  Number(dets.target.textContent);
  if(clickNum === hitrn){
    increaseScore();
    runtime();
    getNewHit();
  };
  
})



runtime();
bubble();
getNewHit();
increaseScore();