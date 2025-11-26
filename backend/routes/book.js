var express = require("express");
var router = express.Router();
var Book = require("./model/bookSchema");

/* GET home page. */
router.get("/", function (req, res, next) {
  res.send("Add Books schema");
});

router.post("/addbook", async function (req, res, next) {
  try {
    const bookid = req.body.Bookid;
    const bookExist = await Book.findOne({ Bookid: bookid });
    if (bookExist) {
      return res.status(400).json({ message: "Book already Exist" });
    } else {
      const data = new Book(req.body);
      await data.save();
      res.status(201).json({ message: "Book Added Successfully" });
    }
  } catch (error) {
    console.log(error);
  }
});

router.get("/getbook", async function (req, res, next) {
  try {
    const bookdata = await Book.find();
    res.json({
      status: 200,
      message: bookdata,
    });
  } catch (error) {
    res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
});

// Update book details
router.put("/updatebook/:id", async (req, res) => {
  const { id } = req.params;
  const { Bookid, Department, Bookname, Discription, Availability } = req.body;

  try {
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      { Bookid, Department, Bookname, Discription, Availability },
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json({ message: "Book updated successfully", updatedBook });
  } catch (error) {
    res.status(500).json({ error: "Error updating book" });
  }
});

router.delete("/deletebook/:_id", async function (req, res, next) {
  try {
    const id = req.params._id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid Book ID" });
    }

    const bookExist = await Book.findById(id);
    if (bookExist) {
      await Book.findByIdAndDelete(id);
      return res.status(200).json({ message: "Book Deleted Successfully" });
    } else {
      return res.status(404).json({ message: "Book not found" });
    }
  } catch (error) {
    console.error("Error deleting book:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;
