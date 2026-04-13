const {constants} = require("../constants")
const errorHandler = (err,req,res,next)=>{
    const statusCode = res.statusCode ? res.statusCode : 500;
    switch (statusCode) {
        case constants.VALIDATION_ERROR:
            res.json({Title: "VALIDATION FAILED",
                message: err.message, 
                stackTrace : err.stack})
            
            break;
        case constants.NOT_FOUND:
            res.json({Title: "NOT FOUND",
                message: err.message, 
                stackTrace : err.stack})
            
            break;
        case constants.UNAUTHORIZED:
            res.json({Title: "UNAUTHORIZED",
                message: err.message, 
                stackTrace : err.stack})
            
            break;
        case constants.FORBIDDEN:
            res.json({Title: "FORBIDDEN",
                message: err.message, 
                stackTrace : err.stack})
            
            break;
        case constants.SERVERERROR:
            res.json({Title: "SERVER ERROR",
                message: err.message, 
                stackTrace : err.stack})
            
            break;
        
        default:
            console.log("No Error, all good!")
            break;
    }
    res.json({Title: "NOT FOUND",message: err.message, stackTrace : err.stack})
}
module.exports = errorHandler