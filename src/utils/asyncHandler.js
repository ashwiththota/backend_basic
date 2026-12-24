const AsyncHandler = (requestHandler) => {
    (req,res,next) => {
        Promise.resolve(requestHandler(req , res, next)).
        catch((err) => next(err))
           
    }
}



export default AsyncHandler



// const asyncHAndler = (fn) => async (req,res,next) => {
//     try{
//        await fn(req,res,next);
//     }
//     catch(error)
//     {
//         res.status(error.code || 500).json({
//             success : false,
//             message : error.message
//         })
//     }
// }
