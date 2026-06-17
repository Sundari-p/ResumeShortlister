const jwt = require("jsonwebtoken");

module.exports = (req,res,next)=>{

const token =
req.header("Authorization");

if(!token){
 return res.status(401)
 .json({msg:"No Token"});
}

try{

const decoded =
jwt.verify(
token,
"secretkey"
);

req.admin = decoded;

next();

}catch(err){

res.status(401)
.json({msg:"Invalid Token"});

}

};