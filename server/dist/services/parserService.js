import * as mammoth from 'mammoth';
import pdf from 'pdf-parse';
export const parseFileContent = async (buffer, mimetype) => {
    try {
        if (mimetype === 'application/pdf') {
            const data = await pdf(buffer);
            return data.text;
        }
        else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
            mimetype === 'application/msword' ||
            mimetype.includes('word')) {
            const result = await mammoth.extractRawText({ buffer });
            return result.value;
        }
        else {
            // Fallback for raw text files
            return buffer.toString('utf-8');
        }
    }
    catch (error) {
        console.error('File parsing error:', error);
        throw new Error('Failed to parse the uploaded file. Ensure it is a valid PDF or DOCX.');
    }
};
