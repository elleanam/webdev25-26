/* Challenge 2: Create the function that will calculate the balance in an account using compound 
interest after t number of years.
let years =
for(let t = 0, t< = years ; t += 1){
let a = p
build += 'year ${t}; $ ${a <bn>
}
Notes:
1) Don't let the formula scare you.  Simply translate it into JS
2) Create a for loop where the loop variable is t and the condition ends at the number of years 
the user specifies in the text input.
3) Use a build variable to create an output that looks like this
Year 1: $xxxxxx
Year 2: $xxxxxx
Year 3: $xxxxxx
...
Year N: $xxxxxx
*/
function compound_Int(){}
let output = documnet.getElementById("output");
    let p = parseFloat(Document.getElementById("p").value);
    let r = parseFloat(Document.getElementById("r").value);
    let n = parseInt(Document.getElementById("n").value);
    let t = parseInt(Document.getElementById("t").value);

    let build = "";

    for(let t = 0 ; t<= years, t+=1){
        let a = p * (1 + r/n)**(n*t)
        build +=' year ${+}: $ ${A. tofixed(2)}<br>;'
    
    }
  output.innerHTML = build;
 
 


