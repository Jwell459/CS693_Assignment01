import express from "express"
import path from "path"
import { fileURLToPath } from "url"

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const app = express()

app.use(express.static("public"))

app.route("/", (req, res) => {
    res.sendFile(path.join(dirname, "public", "index.html"))
})

app.listen(5000, () => {
    console.log("Running on port 5000")
})
