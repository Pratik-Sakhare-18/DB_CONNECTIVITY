import { Schema , model } from "mongoose";

const todoSchema  = new Schema({
    title:{
        type:String,
        requirded:true
    },
    description:{
        type:String,
        required:true
    },
    isComplete:{
        type:Boolean,
        default:false
    }
    
})

const TODO = model("Todo", todoSchema);

export default TODO;