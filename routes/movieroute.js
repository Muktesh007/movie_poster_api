const express = require('express')
const router = express.Router()
const upload = require("../multer")
const passport = require("../config/passport")

const {
    addMovie,
    getAllMovies,
    getMovieById,
    updateMovie,
    deleteMovie
} = require('../controllers/moviecontroller')

const debugUpload = (req, res, next) => {
    console.log("DEBUG route body:", req.body)
    console.log("DEBUG route file:", req.file)
    next()
}

router.post(
    '/add/movies',
    passport.authenticate("jwt", { session: false }),
    upload.single('poster'),
    debugUpload,
    addMovie
)
router.get('/get/movies', passport.authenticate("jwt", { session: false }), getAllMovies)
router.get('/get/movies/:id', passport.authenticate("jwt", { session: false }), getMovieById)
router.put('/update/movies/:id', passport.authenticate("jwt", { session: false }), updateMovie)
router.delete('/delete/movies/:id', passport.authenticate("jwt", { session: false }), deleteMovie)

module.exports = router