console.log("its working")
if (localStorage.getItem("i")) {
    var i = Number(localStorage.getItem("i"))
}
else {
    var i = 1
}

if (localStorage.getItem("d")) {
    var d = Number(localStorage.getItem("d"))
}
else {
    var d = 1
}
const bom = document.getElementById("bom")

bom.addEventListener("click", () => {

    var x = document.getElementById("pro").value
    var y = document.getElementById("sub").value
    var z = document.getElementById('date').value

    if ((x == "") || (y == "") || z == "")
        alert("plese entry somting")

    else {

        localStorage.setItem("pro", x)
        localStorage.setItem("sub", y)
        localStorage.setItem("date", z)
        i = i + 1
        document.getElementById('sn').insertAdjacentHTML('beforeend', `<li class="row${i}">${i}</li>`);
        document.getElementById('pr').insertAdjacentHTML('beforeend', `<li class="row${i}">${x}</li>`);
        document.getElementById('su').insertAdjacentHTML('beforeend', `<li class="row${i}">${y}</li>`);
        document.getElementById('du').insertAdjacentHTML('beforeend', `<li class="row${i}">${z}</li>`);
        document.getElementById('ch').insertAdjacentHTML(
            'beforeend',
            `<li class="row${i}" ><input type="checkbox" id="done_box"><label for="q">done</label></li>`)


        document.addEventListener("change", (event) => {
            // Checks if the clicked element is a checkbox inside an element with class="row2"
            if (event.target.matches(`.row${i} input[type='checkbox']`)) {

                if (event.target.checked) {
                    console.log("Checkbox inside row2 is checked!");


                    var data = Array.from(document.querySelectorAll(".row${i}")).map(Element => Element.innerText.trim())
                    d += 1
                    document.getElementById('snd').insertAdjacentHTML('beforeend', `<li class="row${-d}">${d}</li>`);
                    document.getElementById('prod').insertAdjacentHTML('beforeend', `<liclass="row${-d}" >${data[1]}</li>`);
                    document.getElementById('prod').insertAdjacentHTML('beforeend', `<li class="row${-d}">${data[1]}</li>`);
                    document.getElementById('subd').insertAdjacentHTML('beforeend', `<li class="row${-d}">${data[2]}</li>`);
                    document.getElementById('deld').insertAdjacentHTML('beforeend', `<li class="row${-d}"><button id="del" class="del-btn"><b>delete</b></button></li>`);
                }




            }
        });








        //location.reload
        document.getElementById("pro").value = ""
        document.getElementById("sub").value = ""
        document.getElementById('date').value = ""
    }
})

/*const proe=document.getElementById("pro")
proe.addEventListener("click",()=>{
    proe.style.borderColor= 'blue'
    proe.style.borderStyle="2px solid"
})*/

localStorage.setItem("i", i)
localStorage.setItem("d", d)


const del=document.getElementById("del")

del.addEventListener("click",()=>{

document.querySelectorAll(".go").forEach(Element=>Element.remove())
})
/*
const q=document.getElementById("q")
q.addEventListener("change",()=>{
    if(q.checked){
        var data=Array.from(document.querySelectorAll(".row1")).map(Element=>Element.innerText.trim())
        d+=1
        document.getElementById('snd').insertAdjacentHTML('beforeend', `<li>${d}</li>`);
        document.getElementById('prod').insertAdjacentHTML('beforeend', `<li>${data[1]}</li>`);
        document.getElementById('subd').insertAdjacentHTML('beforeend', `<li>${data[2]}</li>`);
        document.getElementById('deld').insertAdjacentHTML('beforeend', `<li><button id="del" class="del-btn"><b>delete</b></button></li>`);
    }

})
*/







document.addEventListener("change", (event) => {
    // Check if the clicked element is a checkbox inside the top list (#ch)
    if (event.target.matches("#ch input[type='checkbox']") && event.target.checked) {
        
        // Grab the exact class name of the clicked <li> (e.g., "row1", "row2", "row3") this is  how we are getting the class of done
        const rowClass = event.target.parentElement.className.trim();

        // Grab all elements with that exact class , by arr method
        var data = Array.from(document.querySelectorAll(`.${rowClass}`)).map(el => el.innerText.trim());

        d += 1;
        document.getElementById('snd').insertAdjacentHTML('beforeend', `<li class="comp${d}">${d}</li>`);
        document.getElementById('prod').insertAdjacentHTML('beforeend', `<li class="comp${d}">${data[1]}</li>`);
        document.getElementById('subd').insertAdjacentHTML('beforeend', `<li class="comp${d}">${data[2]}</li>`);
        document.getElementById('deld').insertAdjacentHTML('beforeend', `<li class="comp${d}"><button class="del-btn" ><b>delete</b></button></li>`);


        document.querySelectorAll(`.${rowClass}`).forEach(el=>el.remove()) //removwes the elements

    }
});



document.addEventListener("click",(event)=>{
    
    const btn = event.target.closest("#deld button")

    if(btn){
        const roe =btn.parentElement.className.trim()
        document.querySelectorAll(`.${roe}`).forEach(ele=>ele.remove())
    }
})