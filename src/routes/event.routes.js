const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const controller = require("../controllers/event.controller");

router.get("/", auth, controller.getEvents);
router.post("/", auth, role("organizer"), controller.createEvent);
router.put("/:id", auth, role("organizer"), controller.updateEvent);
router.delete("/:id", auth, role("organizer"), controller.deleteEvent);
router.post("/:id/register", auth, controller.registerForEvent);

module.exports = router;
