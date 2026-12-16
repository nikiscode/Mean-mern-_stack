console.log("This is Nodejs")
setTimeout(function(){
   console.log("This is setTimeout timer callback function works after 2 seconds"); 
},2000);
console.log("This is Asynchronous execvtion in Npdejs");
setTimeout(function(){
    console.log("This is another setTimeout timer callback function works after 1 seconds");

},1000);
console.log("This is execution in Nodeja before another setTimeout timer callback function");
