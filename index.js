let count = 0;

function increment() {
    count++;
    let countEl = document.getElementById("count-el");
    countEl.innerText = count;
}

function printSave() {
   let str = document.getElementById("#saves");
   str.innerText = str.innerText + " -" + count;
}

function save()
 {
    console.log(count);
    printSave();
 }