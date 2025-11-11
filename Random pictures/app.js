const btnEL=document.querySelector(".btn");
const imageContainerEL=document.querySelector(".image-container");

btnEL.addEventListener("click",()=>{
    imageNum=3;
addNewImages();
});
function addNewImages()
{  
    for (let index = 0; index <imageNum ; index++) {
          const newImgEl=document.createElement("img")
   newImgEl.src=`https://picsum.photos/300?random=${Math.floor(Math.random()*2000 )}`; 
  imageContainerEL.appendChild(newImgEl);
    }
 
    
   
  
    }