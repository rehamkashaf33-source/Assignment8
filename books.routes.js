const express = require("express");
const router = express.Router();
const controller = require("../controllers/books.controller");

router.post("/collection/books", controller.createBooksCollection);
router.post("/collection/authors", controller.createAuthorsCollection);
router.post("/collection/logs/capped", controller.createLogsCollection);
router.post("/collection/books/index", controller.createIndex);

router.post("/books", controller.insertOneBook);
router.post("/books/batch", controller.insertManyBooks);
router.post("/logs", controller.insertLog);

router.patch("/books/Future", controller.updateFuture);
router.get("/books/title", controller.findByTitle);
router.get("/books/year", controller.findBetweenYears);
router.get("/books/genre", controller.findByGenre);
router.get("/books/skip-limit", controller.skipLimit);
router.get("/books/year-integer", controller.yearInteger);
router.get("/books/exclude-genres", controller.excludeGenres);



router.delete("/books/before-year", controller.deleteBeforeYear);



router.get("/books/aggregate1", controller.aggregate1);
router.get("/books/aggregate2", controller.aggregate2);
router.get("/books/aggregate3", controller.aggregate3);
router.get("/books/aggregate4", controller.aggregate4);

module.exports = router;
