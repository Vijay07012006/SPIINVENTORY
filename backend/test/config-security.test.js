const test=require("node:test");
const assert=require("node:assert/strict");
const {randomBytes}=require("node:crypto");
const {validateEnvironment}=require("../config/environment");
test("required secrets fail closed without touching database",()=>{
 const env={JWT_SECRET:randomBytes(32).toString("base64url"),MONGO_URI:"mongodb://127.0.0.1:27017/synthetic",JWT_EXPIRES_IN:"1h",ADMIN_JWT_EXPIRES_IN:"1h"};
 assert.doesNotThrow(()=>validateEnvironment(env));
 for(const key of Object.keys(env))assert.throws(()=>validateEnvironment({...env,[key]:undefined}));
 assert.throws(()=>validateEnvironment({...env,JWT_SECRET:"short"}));
});
