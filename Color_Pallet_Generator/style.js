// making a function which will genrate random 4 colors 
  let PalletColors=[];

const generateColor=()=>{
let Colors=[];// an empty arry to store the colors 
const letters="0123456789ABCDEF";
for(let i=0;i<4;i++){
    let str="#";
    for(let j=0;j<6;j++){
        let num=Math.floor(Math.random()*16);
        str+=letters[num];
    }
    Colors=[...Colors,str];// adding the color to the array
}
return Colors;
}

// genearting a initial bunch of color pallet which is shown at the starting
 PalletColors=generateColor();

//

// Making a copyBtn funtion to copy the color code form the input tag

const copyMethod












// Here is a pallet generating function 

const createPallet=(color)=>{
    // creating a div for the pallet 
let pallet=document.createElement("div");
pallet.style.backgroundColor=color;// setting the color of the pallet

// creating a input tag to store the color name
let colorText=document.createElement("input");
colorText.setAttribute("value",color);
colorText.setAttribute("readonly");
// now appending the input tag in the div 
pallet.appendChild(colorText);

// creating the copy button 

let copyBtn=document.createElement("button");
//setting the attributes of the button 
copyBtn.setAttribute("onclick",copyMethod);
copyBtn.textContent="copy color ";

// appending the button in the div
pallet.appendChild(copyBtn)

return pallet;
}



const palletDiv=document.querySelector("#pallets");

// making a pallet showing function 
const showPallets=(PalletColors)=>{

    PalletColors.forEach((color)=>{
      let colorPalletDiv=  createPallet(color);
palletDiv.appendChild(colorPalletDiv);})



};

const generateButton=document.querySelector("#generate");

generateButton.addEventListener("click",(e)=>{
    // functions call the pallet generator function again to generate a new , bunch of colors 
let newPallet=generateColor();
PalletColors=newPallet;
showPallets(PalletColors);
     PalletColors=[];
    })





    










