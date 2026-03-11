// async function getData() {
//   try 
//   {
//     let response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
//     let data = await response.json();
//     console.log(data);
//   } 
//   catch (error) 
//   {
//     console.log("Error:", error);
//   }
// }

// getData();


function step1(cb){
  setTimeout(()=>{ console.log("Step1"); cb(); },1000);
}

function step2(cb){
  setTimeout(()=>{ console.log("Step2"); cb(); },1000);
}

step1(function(){
  step2(function(){
    console.log("Done");
  });
});

