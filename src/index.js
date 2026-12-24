//require('dotenv').config({path : './env'})


import "dotenv/config"
import connectDB from "./db/index.js"


connectDB()
.then(( )=>{
    app.on("error",(error0) => {
        console.log("ERRR : ",error);
        throw error
    })
    app.listen(process.env.PORT || 8000 , () => {
        console.log(`Server is ruuning on PORT :   
            ${process.env.PORT || 8000}`
        );
    })
})
.catch((error) => {
   console.log("MOngoDB connection failed !!",error);
   
})
