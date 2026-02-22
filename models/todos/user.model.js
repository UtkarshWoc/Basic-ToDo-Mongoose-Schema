import mongoose from "mongoose"

const userSchema=new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase:true
    },
    email: {
      type: String,
      required: [true,"Password is required"],
      unique: true,
      lowercase: true
    },
    password:{
      type: String,
      required: true
    },
    isActive:boolean
  },
  {timestamps: true}
)

export const User= mongoose.model("User",userSchema)