import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ["boss", "employee"], default: "employee" },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model("User", UserSchema);
