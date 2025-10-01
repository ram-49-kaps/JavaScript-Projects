var selectfield = document.getElementById("selectfield")
var selectText = document.getElementById("selectText")
var List = document.getElementById("list")
var options = document.getElementsByClassName("options")
var arrow = document.getElementById("arrowIcon");

selectfield.onmouseenter = () =>{
    List.classList.toggle("hide");
    arrow.classList.toggle("rotate");
}

for(options of options ){
    options.onclick = () =>{
        selectText.innerHTML = this.textcontent;
        List.classList.toggle("hide")
    }
}

