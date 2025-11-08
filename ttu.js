const body_content=document.querySelector(".bodycontainer");
let addbtn=document.getElementById("newtask");

addbtn.addEventListener("click",function(e){
    let model_container = document.createElement("div");
    model_container.classList.add("model-container");
    model_container.innerHTML=`<div class="text-container" id="modeltaskbox" contenteditable="true">Write your task here...</div>
                <div class="model-color-container">
                    <div class="model-color-pallete" style="background-color: rgb(255, 68, 68);"></div>
                    <div class="model-color-pallete" style="background-color: rgb(18, 216, 216);"></div>
                    <div class="model-color-pallete" style="background-color: rgb(177, 52, 222);"></div>
                    <div class="model-color-pallete" style="background-color: rgb(99, 220, 105);"></div>
                </div>`
    body_content.append(model_container);
    let modeltaskbox = document.getElementById("modeltaskbox");
    modeltaskbox.addEventListener("focus", () => {
        if (modeltaskbox.innerText === "Write your task here...") {
            modeltaskbox.innerText = "";
        }
    });
    modeltaskbox.addEventListener("blur", () => {
        if (modeltaskbox.innerText.trim() === "") {
            modeltaskbox.innerText = "Write your task here...";
        }
    });

    let subbtn=document.getElementById("removetask");
    subbtn.addEventListener("click",function(e){
        let removemodel=model_container;
        removemodel.remove()
    });
    
});


