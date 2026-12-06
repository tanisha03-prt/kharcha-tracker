const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: [
        "budget",
        "goal",
        "success",
        "warning",
        "info",
      ],
      default: "info",
    },

    isRead: {
      type: Boolean,
      default: false,
    },

    // Prevent duplicate automatic notifications
    notificationKey: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

notificationSchema.index(
  {
    userId: 1,
    notificationKey: 1,
  },
  {
    unique: true,
    sparse: true,
  }
);

module.exports =
  mongoose.model(
    "Notification",
    notificationSchema
  );