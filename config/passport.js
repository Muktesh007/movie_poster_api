const passport = require('passport')
const JwtStrategy = require('passport-jwt').Strategy
const ExtractJwt = require('passport-jwt').ExtractJwt

const User = require("../models/auth")

const options = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.JWT_SECRET || "mykeypswrd"
}

passport.use(
    new JwtStrategy(options, async (payload, done) => {
        try {
            const user = await User.findById(payload.id)

            if (user) {
                return done(null, user)
            }

            return done(null, false)
        } catch (err) {
            console.error("JWT auth error:", err)
            return done(err)
        }
    })
)

module.exports = passport