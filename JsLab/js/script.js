// let count = 0;
// function artir() {
//   let step = Number(document.getElementById("step").value);
//   count += step;
//   document.getElementById("count").textContent = count;
// }
// function azalt() {
//   let step = Number(document.getElementById("step").value);
//   count -= step;
//   if (count < 0) {
//     count = 0;
//   }
//   document.getElementById("count").textContent = count;
// }
// function reset() {
//     count=0;
//     document.getElementById("count").innerText=count;
// }


// let data = [
//     "gunel",
//     "gunes",
//     "gulbike",
//     "gulsum"
// ];
// function search() {
//     let input = document.getElementById("search").value.toLowerCase();
//     let result = document.getElementById("results");
//     result.innerHTML = "";
//     data.forEach(item => {
//         if (item.toLowerCase().includes(input)) {
//             let li = document.createElement("li");
//             li.textContent = item;
//             result.appendChild(li);
//         }
//     });
// }
// let data = [
//     "gunel",
//     "gunes",
//     "gulbike",
//     "gulsum",
//     "gulten",
//     "gunelemun",
//     "gultekin"
// ];
// let result = document.getElementById("results");
// data.forEach(name => {
//     let li = document.createElement("li");
//     li.textContent = name;
//     // li.style.display = "none"; 
//     result.appendChild(li);
// });

// function search() {
//     let input = document.getElementById("search").value.toLowerCase(); let lis = result.getElementsByTagName("li");
//     let count = 0;
//     for (let li of lis) {
//         if (li.textContent.toLowerCase().includes(input)) {
//             li.style.display = "list-item";
//             count++;
//         } else {
//             li.style.display = "none";
//         }
//     }
//     document.getElementById("count").textContent = count > 0
//         ? "umumi " + count + " netice tapildi"
//         : "not found";
// }
// //search mentiqi
// document.getElementById("search").addEventListener("input", search);


function addItem(){
    let input=document.getElementById("taskInput");
    taskText=input.value;
    let li=document.createElement("li");
    li.innerText=taskText
    document.getElementById("taskList").appendChild(li)
    input.value=""
   
}







