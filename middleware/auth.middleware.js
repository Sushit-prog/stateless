import jwt from "jsonwebtoken"



export const authenticationToken = (req,res,next)=>{
  const token = req.header("Authorization")

  if(!token) return res.status(401).json({message:"Access denied no token provided"})

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)

      req.body=decoded
      next()
    } catch (error) {
      
    }
}