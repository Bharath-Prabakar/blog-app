// import { Schema } from "mongoose";
// import mongoose from "mongoose";

// const userSchema = new Schema(
//   {
//     clerkUserId: {
//       type: String,
//       required: true,
//       unique: true,
//     },
//     username: {
//       type: String,
//       required: true,
//       unique: true,
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//     },
//     img: {
//       type: String,
//     },
//     savedPosts: {
//       type: [String],
//       default: [],
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("User", userSchema);

// Inside user.model.js
import { Schema } from "mongoose";
import mongoose from "mongoose";

const userSchema = new Schema(
  {
    clerkUserId: {
      type: String,
      required: true,
      unique: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    img: {
      type: String,
    },
    // Add this section
    publicMetadata: {
      role: {
        type: String,
        default: "user"
      }
    },
    savedPosts: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
