const User = require('../models/auth')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || "mykeypswrd"

const sendError = (res, err, statusCode = 500) => {
    console.error("Auth error:", err)
    res.status(statusCode).json({
        message: err?.message || "Something went wrong",
        error: process.env.NODE_ENV !== "production" ? err?.stack : undefined
    })
}

const register = async (req, res) => {
    try {
        const existingUser = await User.findOne({
            email: req.body.email
        })

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            })
        }

        const hashedpassword = await bcrypt.hash(req.body.password, 10)

        const newuser = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: hashedpassword
        })

        res.status(201).json({
            message: "User registered",
            user: newuser
        })
    } catch (err) {
        sendError(res, err)
    }
}

const login = async (req, res) => {
    try {
        const user = await User.findOne({
            email: req.body.email
        })

        if (!user) {
            return res.status(400).json({
                message: "user not found"
            })
        }

        const ismatch = await bcrypt.compare(req.body.password, user.password)

        if (!ismatch) {
            return res.status(400).json({
                message: "Invalid password"
            })
        }

        const token = jwt.sign({
            id: user._id
        }, JWT_SECRET, {
            expiresIn: "7d"
        })

        res.json({
            message: "Login successful",
            token
        })
    } catch (err) {
        sendError(res, err)
    }
}

module.exports = {
    register,
    login
}