//port config
const port = 3001;

const name ="Sasrika";
const batch ="24.1";
//express config
const exp = require('express');
//config the server application
const app = exp();

app.use(exp.json());
app.use(exp.static('public'));



//old way
//app.listen(port,function(){
   // console.log("${port}");

//})

app.get('/api/HI',(req,res)=>{
    res.json({message:"Hello"});

})

//my way
app.listen(port,()=>{
    console.log(`Server Started At port ${port}.\n Enter ctrl+c to stop the server`);
});

// // new way
// app.listen(port);

console.log(`Name: ${name}\nBatch: ${batch}`);