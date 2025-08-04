const port =4000;
const express = require('express');
const app=express();
const mongoose=require('mongoose');
const jwt=require('jsonwebtoken');
const multer=require('multer');
const cors=require('cors');
const path=require('path');
const { read } = require('fs');
const { log } = require('console');
app.use(express.json());
app.use(cors());
mongoose.connect("mongodb+srv://suriyaa032004:srihari1979@cluster0.jidbf.mongodb.net/shop-app");
const storage=multer.diskStorage({
    destination:'./upload/images',
    filename:(req,file,cb)=>{
        return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
    }
});
app.get("/",(req,res)=>{
    res.send("welcome to local host 4000");
});
const upload=multer({storage:storage});
app.use('/images',express.static('upload/images'));
app.post('/upload',upload.single('product'),(req,res)=>{
    res.json({
        success:1,
        image_url:`http://localhost:${port}/images/${req.file.filename}`
    })
})
const Product=mongoose.model('products',{
    id:{
        type:Number,
        required:true,
    },
    name:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        requried:true,
    },
    old_price:{
        type:Number,
        required:true,
    },
    new_price:{
        type:Number,
        required:true,
    },
    category:{
        type:String,
        required:true,
    },
    date:{
        type:Date,
        default:Date.now(),
    },
    available:{
        type:Boolean,
        default:true,
    }

});
app.post('/addproduct',async (req,res)=>{
    let products=await Product.find({});
    let id;
    if(products.length>0){
        let last_product_array=products.slice(-1);
        let last_product=last_product_array[0];
        id=last_product.id+1;
    }else{
        id=1;
    }
    const product=new Product({
        id:id,
        name:req.body.name,
        image:req.body.image,
        old_price:req.body.old_price,
        new_price:req.body.new_price, 
        category:req.body.category,
    })
    await product.save();
    res.json({
        success:true,
        name:req.body.name,
    })

    
})
app.post('/removeproduct',async (req,res)=>{
    await Product.findOneAndDelete({id:req.body.id})
    res.json({
        success:1,
    })
})
app.get('/allproducts',async (req,res)=>{
    let products=await Product.find({});
    res.send(products)
    
})
const Users=mongoose.model('Users',{
    name:{
        type:String
    },
    email:{
        type:String,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    cartdata:{
        type:Object
    },
    date:{
        type:Date,
        default:Date.now()
    }
})
app.post('/signup',async(req,res)=>{
    let check=await Users.find({email:req.body.email});
    if(check.length>0){
        return res.status(400).json({success:false,errors:"Existing Email Id"});
    }else{
        let cart={};
        for(let i=0;i<300;i++){
            cart[i]=0;
        }
        const user=new Users({
            name:req.body.name[0],
            cartdata:cart,
            email:req.body.email[0],
            password:req.body.password[0]

        })
        await user.save();
        const data={
            user:{
                id:user.id
            }
        }
        const token=jwt.sign(data,'secret_ecom');
        res.json({success:true,token});
    }
})
app.post('/login',async(req,res)=>{
    let check=await Users.find({email:req.body.email});    
    if(check.length>=1){
        if(check[0].password===req.body.password[0]){
            const data={
                user:{
                    id:check[0].id
                }
            }
            const token=jwt.sign(data,'secret_ecom');
            res.json({success:true,token});
        }else{
            res.json({success:false,error:"password"});
        }
    }else{
        res.json({success:false,error:"email"});
    }
})
const fetchuser=async(req,res,next)=>{
    const token=req.header('auth-token');
    const data=jwt.verify(token,'secret_ecom');    
    req.user=data.user;
    next();

}
app.post('/addtocart',fetchuser,async(req,res)=>{    
    let userData= await Users.findOne({_id:req.user.id});
    userData.cartdata[req.body.id]+=1;
    await Users.findOneAndUpdate({_id:req.user.id},{cartdata:userData.cartdata});
    console.log(userData);
    
    
})
app.listen(port,(error)=>{
    if(!error){
        console.log("sever started");
    }else{
        console.log("Error :"+error);
    }
})