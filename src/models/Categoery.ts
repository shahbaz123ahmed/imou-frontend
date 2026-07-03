import mongoose from "mongoose";

const CategorySchema =new mongoose.Schema({
    name:{
        type:String,
        required:[true,'Category name is required'],
        trim:true,
    },
    slug:{
        type:String,
        required:[true,'Category slug is required'],
        trim:true,
    },
    description:{
        type:String,
        trim:true,
    },
    image:{
        url:String,
        public_id:String,
    },

},{timestamps:true});

const Category = mongoose.models.Category || mongoose.model('Category',CategorySchema);