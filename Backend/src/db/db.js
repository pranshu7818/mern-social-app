const mongoose = require('mongoose')


const connectDb = async()=>{
    try {
        const cnn = await mongoose.connect(process.env.MONGO_URI)
        console.log('connected to db')
    } catch (error) {
        console.log('error in db',error)
    }
}


module.exports = connectDb