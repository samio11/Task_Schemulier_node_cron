import mongoose, { Schema } from "mongoose";

const SubmissionSchema = new Schema(
  {
    links: [{ type: String }],
    submittedAt: { type: Date, default: Date.now },
    isLate: { type: Boolean, default: false },
  },
  { _id: false }
);

const TaskSchema = new Schema(
  {
    title: { type: String, required: true },
    description: String,
    assignedTo: { type: Schema.Types.ObjectId, ref: "User", required: true },
    assignedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    links: [{ type: String }],
    submissions: [SubmissionSchema],
    lateCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const TaskModel = mongoose.model("Task", TaskSchema);
