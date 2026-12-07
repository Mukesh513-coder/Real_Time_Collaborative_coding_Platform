import mongoose from "mongoose";

const workspaceFileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    content: { type: String, required: true },
  },
  { _id: false },
);

const dependencySchema = new mongoose.Schema(
  {
    manager: { type: String, required: true, enum: ["npm", "pip", "cargo", "maven"] },
    name: { type: String, required: true },
    version: { type: String, required: true },
  },
  { _id: false },
);

const workspaceSchema = new mongoose.Schema(
  {
    ownerId: {
      type: String,
      required: true,
      unique: true,
    },
    files: {
      type: [workspaceFileSchema],
      required: true,
      default: [],
    },
    dependencies: {
      type: [dependencySchema],
      default: [],
    },
  },
  { timestamps: true },
);

export default mongoose.model("Workspace", workspaceSchema);
