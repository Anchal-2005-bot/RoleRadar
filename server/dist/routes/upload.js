import { Router } from 'express';
import multer from 'multer';
import { parseFileContent } from '../services/parserService.js';
const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB limit
router.post('/', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No resume file provided.' });
        }
        const extractedText = await parseFileContent(req.file.buffer, req.file.mimetype);
        if (!extractedText || extractedText.trim().length === 0) {
            return res.status(400).json({ error: 'Document appears empty or contains no readable text.' });
        }
        res.status(200).json({ extractedText });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'File upload processing failed.', details: error.message });
    }
});
export default router;
