import { analyzeResume } from './client/../server/services/openai.service.js';

async function test() {
  try {
    const res = await analyzeResume("Dummy John Doe Software Engineer Resume with 5 years experience.", "Software Engineer");
    console.log(res);
  } catch (err) {
    console.error(err);
  }
}
test();
