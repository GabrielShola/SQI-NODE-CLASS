// call your package
const express = require("express")
const app = express()

const dotEnv = require("dotenv")
dotEnv.config() // my file pls recognise my dot

let product = ["bluetooth", "firebase", "hi new"]
//app.get(path, callback)
app.get("/", (req, res)=>
    res.send(product)
)


// start your server: app.listen
let PORT = process.env.PORT
app.listen(PORT, (err)=>{
    if (err){
        console.log(err)
    }
    else{
        console.log(`Server started successfully at port ${PORT}`)
    }
})







let school = ["Afro", "Bbhs", "Oronna"]
console.log(school)
let hisGrace = [
    {name: "Ifeoluwa Akinbande",
    address: "Elega"
    },
    {name: "ADewale John"}
]
console.log(hisGrace)