import fs from 'fs';
import FormData from 'form-data';
import fetch from 'node-fetch'; // Need node-fetch natively if node < 18, but Node 18+ has fetch. 
// We will just use native fetch
const formData = new FormData();
// Add a dummy text file
formData.append('resume', Buffer.from('Dummy resume text for John Doe'), { filename: 'resume.pdf', contentType: 'application/pdf' });
formData.append('jobDescription', 'Engineer');

fetch('http://localhost:5000/api/analyze', {
  method: 'POST',
  body: formData
}).then(r => r.json().then(data => ({status: r.status, data})))
  .then(console.log)
  .catch(console.error);
