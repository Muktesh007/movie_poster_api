const cloudinary = require("cloudinary").v2

const cloudName = process.env.CLOUD_NAME
const apiKey = process.env.API_KEY
const apiSecret = process.env.API_SECRET

if (!cloudName || !apiKey || !apiSecret) {
    console.error("Cloudinary environment variables are missing")
}

cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret
})

module.exports = cloudinary