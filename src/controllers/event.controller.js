const events = require("../data/events");
const sendEmail = require("../utils/sendEmail");

exports.createEvent = (req, res) => {
  const event = {
    id: Date.now().toString(),
    ...req.body,
    createdBy: req.user.id,
    participants: []
  };
  events.push(event);
  res.status(201).json(event);
};

exports.getEvents = (req, res) => {
  res.json(events);
};

exports.updateEvent = (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (!event) return res.status(404).json({ error: "Event not found" });

  Object.assign(event, req.body);
  res.json(event);
};

exports.deleteEvent = (req, res) => {
  const index = events.findIndex(e => e.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Event not found" });

  events.splice(index, 1);
  res.json({ message: "Event deleted" });
};

exports.registerForEvent = async (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (!event) return res.status(404).json({ error: "Event not found" });

  if (event.participants.includes(req.user.id)) {
    return res.status(400).json({ error: "Already registered" });
  }

  event.participants.push(req.user.id);
  await sendEmail(req.user.id, event.title);

  res.json({ message: "Registered successfully" });
};
