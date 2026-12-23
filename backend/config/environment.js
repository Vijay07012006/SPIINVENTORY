function validateEnvironment(env=process.env){
  if(typeof env.JWT_SECRET!=="string"||env.JWT_SECRET.length<32)throw Error("JWT signing configuration unavailable");
  if(typeof env.MONGO_URI!=="string"||!env.MONGO_URI)throw Error("Database configuration unavailable");
  if(!env.JWT_EXPIRES_IN||!env.ADMIN_JWT_EXPIRES_IN)throw Error("Token lifetime configuration unavailable");
}
module.exports={validateEnvironment};
