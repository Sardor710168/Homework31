const express = require("express")
const app = express()

app.use(express.json())

const userRoutes = require("./routes/users")
const postRoutes = require("./routes/posts")
const commentRoutes = require("./routes/comments")

app.use("/users", userRoutes)
app.use("/posts", postRoutes)
app.use("comments",commentRoutes)

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server ${PORT} portda ishlayapti...`)
})