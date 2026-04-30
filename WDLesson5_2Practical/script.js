/* Challenge 2: Complete the init() function so that you build HTML output as per the wireframe diagram image.
Notes:
1) Give each info card div a class od "card"
2) Images
   a. Titles and Pizza are both images stored in the images folder.
   b. When creating the images give each a class of either "title" or "pizza" respectively
   c. Each image has been conveniently labeled with a number at the end in order to use a 
      loop to retrieve the images.
3) Create an appropriate random price to display for each pizza (say 13 To 35). No HTML element needed
4) Enter quantity is a text input No need to give it an id.
5) Buy is a button input No need to givrf it an event listener.

Now that you have the template, use a for loop to produce all five pizza cards.
*/ 
let build "";
for(let i=0; i<5; i++){
   build+='<div class=' <"card">
   
}


// Go to style.css for Challenge 3 - 6

//init() function is called when the page loads in index.html
function init(){
  let output = document.getElementById("output");
  let build = "",
  
  for(let i = 1; i<= 5 ; i +=1 ){
   let price = Math.floor(Math.random()*(35 - 15 + 1) + 15);
   build+=`<div class= "card">
               < img src = "images/title${i}.png">
               < img src= "images/pizza${i}.jpg">
               $${price}<input type = "text" placeholder = "Enter quantity">
               <input type = "button" value ="buy"></input>
                  
             </div>`;
   }
   output.innerHTML = build;

}

