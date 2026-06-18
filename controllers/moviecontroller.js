const Movie = require("../models/movie");

const sendError = (res, err, statusCode = 500) => {
    console.error("Error:", err);
    res.status(statusCode).json({
        message: err?.message || "Something went wrong",
        error: process.env.NODE_ENV !== "production" ? err?.stack : undefined
    });
};

const addMovie = async (req, res) => {
    try {
        console.log("addMovie req.body:", req.body);
        console.log("addMovie req.file:", req.file);

        if (!req.file) {
            return sendError(res, new Error("Missing uploaded file (poster)"), 400);
        }

        const movie = await Movie.create({
            title: req.body.title,
            director: req.body.director,
            hero: req.body.hero,
            genre: req.body.genre,
            poster: req.file.path
        });

        res.status(201).json({
            message: "Movie added",
            movie
        });

    } catch (err) {
        sendError(res, err);
    }
};

const getAllMovies = async (req, res) => {
    try {
        const movies = await Movie.find();

        res.status(200).json({
            message: "Movies fetched",
            movies
        });

    } catch (err) {
        sendError(res, err);
    }
};

const getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        res.status(200).json({
            message: "Movie fetched",
            movie
        });

    } catch (err) {
        sendError(res, err);
    }
};

const updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "Movie updated",
            movie
        });

    } catch (err) {
        sendError(res, err);
    }
};

const deleteMovie = async (req, res) => {
    try {
        await Movie.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Movie deleted"
        });

    } catch (err) {
        sendError(res, err);
    }
};

module.exports = {
    addMovie,
    getAllMovies,
    getMovieById,
    updateMovie,
    deleteMovie
};