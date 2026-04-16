const texts = [
 { text: "Discipline Creates Rank", color: "#2e7d32", bg: "#e8f5e9" },
 { text: "Focus Like a Topper", color: "#c62828", bg: "#ffebee" },
 { text: "Consistency Wins UPSC", color: "#1565c0", bg: "#e3f2fd" }
];

let i = 0, j = 0, isDeleting = false;

function typeEffect(){
  const el = document.getElementById("typing");
  if(!el){
    setTimeout(typeEffect, 500);
    return;
  }

  const current = texts[i];

  el.innerHTML = current.text.substring(0, j);

  el.style.color = current.color;
  el.style.background = current.bg;

  if(!isDeleting){
    j++;
    if(j > current.text.length){
      isDeleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  } else {
    j--;
    if(j < 0){
      isDeleting = false;
      i = (i + 1) % texts.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 40 : 80);
}

document.addEventListener("DOMContentLoaded", typeEffect);
