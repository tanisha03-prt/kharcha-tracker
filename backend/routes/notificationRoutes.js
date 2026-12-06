const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const {
  getNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} = require(
  "../controllers/notificationController"
);


// =========================================================
// GET ALL NOTIFICATIONS
// GET /api/notifications
// =========================================================

router.get(
  "/",
  authMiddleware,
  getNotifications
);


// =========================================================
// MARK ALL AS READ
// PUT /api/notifications/read-all
// =========================================================

router.put(
  "/read-all",
  authMiddleware,
  markAllAsRead
);


// =========================================================
// MARK ONE AS READ
// PUT /api/notifications/:id/read
// =========================================================

router.put(
  "/:id/read",
  authMiddleware,
  markAsRead
);


// =========================================================
// DELETE
// DELETE /api/notifications/:id
// =========================================================

router.delete(
  "/:id",
  authMiddleware,
  deleteNotification
);


module.exports = router;