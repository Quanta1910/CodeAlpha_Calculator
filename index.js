const buttons = document.querySelectorAll("button");
const result = document.getElementById("result");

for(let i=0; i<buttons.length; i++){
    buttons[i].addEventListener("click",()=>{
        const btnValue = buttons[i].innerText;
        if (btnValue === "C"){
            result.value = "";
        }else if (btnValue === "="){
            try{
                result.value = eval(result.value);
            }catch{
                result.value = "Error";
            };
        }else{
            result.value += btnValue;
        };
    });
};