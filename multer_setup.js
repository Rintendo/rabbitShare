import multer from "multer";
import path from "path";
import { customAlphabet } from "nanoid";
import { fileTypeFromBuffer } from "file-type";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, "./uploads");

const fileWhitelist = new Set ([
// image formats
    "image/jpeg",
    "image/png", 
    "image/gif",
    "image/heic",

// video
    "video/quicktime",
    "video/mp4",
    "video/webm",
    "video/x-msvideo",
    "video/mpeg",
// audio
    "audio/mpeg",
    "audio/wav",
    "audio/ogg",
    "audio/mp4",
    "audio/webm",
// documents
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/zip",
    "application/json",
    "text/csv",
    "text/plain"
])

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir)
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9) + ext;
    cb(null, file.fieldname + '-' + uniqueSuffix);
  }
})




const upload = multer({ 
    storage: storage,
    dest: uploadDir,
    limits: {fileSize: 500 * 1024 * 1024},
    fileFilter: (req, file, cb) => {
        console.log(file);
        cb(null, true);
    }
});





const uploadMiddleware = upload.single('imgUp');


export {upload, uploadMiddleware}
