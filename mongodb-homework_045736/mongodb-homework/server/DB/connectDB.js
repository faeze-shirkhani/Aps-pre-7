const mongoose = require("mongoose")

const connect = (url) =>{
    try {
        return mongoose.connect(url)
    } catch (error) {
        console.error(error)
    }
}

module.exports = connect