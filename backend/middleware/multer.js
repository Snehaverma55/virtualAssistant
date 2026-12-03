import { randomUUID } from "node:crypto";
import { extname } from "node:path";
import multer from "multer"
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./public")
    },
    filename: (req, file, cb) => {
        cb(null, `${randomUUID()}${extname(file.originalname)}`);
    }
})

const upload = multer({storage})
export default upload