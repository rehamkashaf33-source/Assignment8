const mongoose = require("mongoose");
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  year: Number,
  genres: [String]
});

const Book = mongoose.model("Book", bookSchema);
exports.createBooksCollection = async (req, res) => {
  try {
    await mongoose.connection.createCollection("books", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: {
              bsonType: "string",
              minLength: 1
            }
          }
        }
      }
    });

    res.send("Books collection created with validation");
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Create implicit collection "authors"

exports.createAuthorsCollection = async (req, res) => {
  try {
    await mongoose.connection.collection("authors").insertOne({
      name: "George Orwell"
    });

    res.send("Authors collection created implicitly");
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// Create capped collection "logs"

exports.createLogsCollection = async (req, res) => {
  try {
    await mongoose.connection.createCollection("logs", {
      capped: true,
      size: 1024 * 1024
    });

    res.send("Capped logs collection created");
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Create index on title

exports.createIndex = async (req, res) => {
  try {
    await Book.collection.createIndex({ title: 1 });
    res.send("Index created on title");
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Insert one book

exports.insertOneBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.json(book);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Insert multiple books

exports.insertManyBooks = async (req, res) => {
  try {
    const books = await Book.insertMany(req.body);
    res.json(books);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Insert log

exports.insertLog = async (req, res) => {
  try {
    await mongoose.connection.collection("logs").insertOne({
      message: "New Log",
      date: new Date()
    });

    res.send("Log inserted");
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Update book "Future"

exports.updateFuture = async (req, res) => {
  try {
    await Book.updateOne(
      { title: "Future" },
      { $set: { year: 2022 } }
    );

    res.send("Book updated");
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Find by title

exports.findByTitle = async (req, res) => {
  try {
    const book = await Book.find({ title: req.query.title });
    res.json(book);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Find between years

exports.findBetweenYears = async (req, res) => {
  try {
    const books = await Book.find({
      year: { $gte: +req.query.from, $lte: +req.query.to }
    });

    res.json(books);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Find by genre

exports.findByGenre = async (req, res) => {
  try {
    const books = await Book.find({
      genres: req.query.genre
    });

    res.json(books);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Skip 2, limit 3, sort desc

exports.skipLimit = async (req, res) => {
  try {
    const books = await Book.find()
      .sort({ year: -1 })
      .skip(2)
      .limit(3);

    res.json(books);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// Year stored as integer

exports.yearInteger = async (req, res) => {
  try {
    const books = await Book.find({
      year: { $type: "int" }
    });

    res.json(books);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Exclude Horror & Science Fiction

exports.excludeGenres = async (req, res) => {
  try {
    const books = await Book.find({
      genres: { $nin: ["Horror", "Science Fiction"] }
    });

    res.json(books);
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Delete before year

exports.deleteBeforeYear = async (req, res) => {
  try {
    await Book.deleteMany({
      year: { $lt: +req.query.year }
    });

    res.send("Deleted successfully");
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// Aggregate 1

exports.aggregate1 = async (req, res) => {
  try {
    const result = await Book.aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $sort: { year: -1 } }
    ]);

    res.json(result);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// Aggregate 2

exports.aggregate2 = async (req, res) => {
  try {
    const result = await Book.aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { title: 1, author: 1, year: 1 } }
    ]);

    res.json(result);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// Unwind genres

exports.aggregate3 = async (req, res) => {
  try {
    const result = await Book.aggregate([
      { $unwind: "$genres" }
    ]);

    res.json(result);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// Join books with logs

exports.aggregate4 = async (req, res) => {
  try {
    const result = await Book.aggregate([
      {
        $lookup: {
          from: "logs",
          localField: "title",
          foreignField: "message",
          as: "logsData"
        }
      }
    ]);

    res.json(result);
  } catch (err) {
    res.status(500).json(err.message);
  }
};
