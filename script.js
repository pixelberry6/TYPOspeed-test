let startTime;

function startTest(){

  startTime = new Date().getTime();

  document.getElementById("input").value = "";

}

document
.getElementById("input")
.addEventListener("input", function(){

  const sentence =
  document.getElementById("sentence").innerText;

  const typed =
  document.getElementById("input").value;

  const currentTime =
  new Date().getTime();

  const timeTaken =
  (currentTime - startTime) / 1000;

  document.getElementById("time").innerText =
  timeTaken.toFixed(1);

  const words =
  typed.trim().split(" ").length;

  const wpm =
  Math.round((words / timeTaken) * 60);

  document.getElementById("wpm").innerText =
  wpm || 0;

  let mistakes = 0;

  for(let i=0; i<typed.length; i++){

    if(typed[i] !== sentence[i]){
      mistakes++;
    }

  }

  document.getElementById("mistakes").innerText =
  mistakes;

});