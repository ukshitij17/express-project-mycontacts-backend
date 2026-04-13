const express = require("express")
const errorHandler = require("./middleware/errorHandler")
const dotenv = require("dotenv").config()
const app = express()

const port = process.env.PORT || 5000

//body parser 
app.use(express.json())
app.use("/api/contacts",require("./routes/contactRoutes")) //middleware
app.use(errorHandler)
// app.use("/api/contacts",require("./routes/contactRoutes")) //.use -> middleware


// app.get("/api/contacts/:id",(req,res)=>{
//     res.json({message: `Get the contact for ${req.params.id}`})
// })
app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`)
})


//Server.js(main file), you cannot define all the routes here, so we have created -> routes/contactRoutes.js , now to write the logic inside the contactRoutes we have used -> contactControllers