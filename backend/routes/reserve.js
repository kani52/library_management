var express = require("express");

const { route } = require("./book");

var router = express.Router();

var reserveSchema = require("./model/reserveBookSchema");

var bookSchema = require("./model/bookSchema");

/* GET home page. */

router.get("/", function (req, res, next) {
  res.send("Resrve book backend");
});

/* POST Reserve a book */

router.post("/addreserve", async function (req, res, next) {
  try {
    const { Name, StudentID, Bookname, Feedback, ReserveDate, ReturnDate } =
      req.body;

    // Save reservation details

    const newReservation = new reserveSchema({
      Name,

      StudentID,

      Bookname,

      Feedback,

      ReserveDate,

      ReturnDate,
    });

    await newReservation.save();

    // Decrease book availability

    res.status(201).json({
      status: 200,

      message: "Book Successfully Reserved",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Error reserving book" });
  }
});

router.get("/getreserve", async function (req, res, next) {
  try {
    const reserve = await reserveSchema.find();

    res.json({
      status: 200,

      message: reserve,
    });
  } catch (error) {
    console.log(error);
  }
});

router.put("/decreaseAvailability", async function (req, res, next) {
  try {
    const { Bookname } = req.body;

    const updatedBook = await bookSchema.findOneAndUpdate(
      { Bookname: Bookname },

      { $inc: { Availability: -1 } }, // Decrease availability by 1

      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({
      status: 200,

      message: "Book availability updated",

      updatedBook,
    });
  } catch (error) {
    console.log(error);
  }
});

module.exports = router;
