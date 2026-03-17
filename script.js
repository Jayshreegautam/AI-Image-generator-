function generate(){

let prompt=document.getElementById("prompt").value;

if(prompt===""){
alert("Enter prompt");
return;
}

let image="https://source.unsplash.com/600x400/?"+prompt+",digital art";

document.getElementById("result").src=image;

}

let upload=document.getElementById("upload");

upload.onchange=function(){

let file=this.files[0];

let reader=new FileReader();

reader.onload=function(e){

document.getElementById("result").src=e.target.result;

}

reader.readAsDataURL(file);

}

function download(){

let img=document.getElementById("result").src;

let link=document.createElement("a");

link.href=img;
link.download="ai-image";

link.click();

}