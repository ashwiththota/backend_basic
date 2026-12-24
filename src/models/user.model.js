import mongoose, {Schema, trusted} from "mongoose"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const uerSchema = new Schema({
 id : {
    type : String,
    required : true,
    unique : true
    },
    username : {
        type : String,
        required : true,
        lowercase : true,
        unique : true,
        trim : true,
        index : true
    },
    fullname : 
    {
        type : String,
        reuired : true,
        uppercase : true,
        trim : true,
        index : true
    },
    // image here we need to store a url
    avatar :
    {
        type : String, // cloudinary
        reqired : true
        
    },

    coverimage : 
    {
         type : String
    },
    watchHistory : 
    {
        type :Schema.Types.ObjectId,
        ref : "Video"

    },
    password : 
    {
        type : String,
        required : [true,'PAssword is reuired']
    },
    refreshtoken :
    {
        type : String
    }
     
}, {timestamps : true})


userSchema.pre("save" , async function (next) {
    if(!this.isModified("passwrod")) return next()

        this.password = bcrypt.hash(this.password, 10)
        next()
})


userSchema.methods.isPasswordCorrect = async function 
(passowrd){
     return await bcrypt.compare(password , this.password)
     
} 

userSchema.methods.generateAcessToken = function(){
    jwt.sign(
        {
            _id : this._id,
            email : this.email,
            username : this.username,
            fullname : this.fullname
        },
        process.env.ACESS_TOKEN_SECRET,
        {
            expiresIn : process.env.ACESS_TOKEN_EXPIRY
        }
    )

}

userSchema.methods.generateRefreshToken = function(){
    jwt.sign(
        {
            _id : this._id
            
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn : process.env.REFRESH_TOKEN_EXPIRY
        }
    )
    
}

export const User = mongoose.model("USer" , userSchema) 