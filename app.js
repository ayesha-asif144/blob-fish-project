
let img = document.getElementById('ugly');

function Cross(){
         img.style.display = 'none';
         if(img.style.display==='none'){
            alert('picture is disappear');
         }
}

function Tick(){
    img.style.display = 'inline';
    if(img.style.display==='inline'){
            alert('picture is Visible');
         }
}
// function Change(){
//    let images=['images/fish 1.jpg','images/fish 2.jpg','images/fish 3.jpg','images/fish 5.jpg','images/fish 6.jpg','images/fish 7.jpg','images/fish 8.jpg','images/fish 9.jpg'];
//    for(let i=0;i<images.length;i++){
//     setTimeout(()=>{
//         img.src=images[i];
//     },i*500);
//     img.style.width='500px';
//     img.style.height='300px';
//    }
// }
function Change(){
    let images=['images/fish 1.jpg','images/fish 2.jpg','images/fish 3.jpg','images/fish 5.jpg','images/fish 6.jpg','images/fish 7.jpg','images/fish 8.jpg','images/fish 9.jpg'];
    let RandomImg=Math.floor(Math.random()*images.length);{
       img.src=images[RandomImg];
       img.style.width='500px';
       img.style.height='300px';
    }
}