import {v2 as cloudinary} from "cloudinary"

import fs from "fs"


cloudinary.config({
    cloud_name : process.env.CLODINARY_CLOUD_NAME,
    api_key : process.env.CLODINARY_API_KEY ,
    api_secret : process.env.CLOUDINARY_API_KEY_SECRET
})



const uploadOnCloudinary = async (loaclFilePath) => {
    try {
        if(!loaclFilePath) return null
        const response = await cloudinary.uploader.upload(loaclFilePath , {
            resource_type : "auto"
        })

        // file uploaded successfully 
        
        console.log("file is uploaded on cloudianry " , response.url);

        return response;
        
    } catch (error) {
        // if it is failed to upload the file just delete from the local server or simply unlink the file path
        fs.unlinkSync(loaclFilePath)
    }
}

