import { GoogleGenerativeAI } from "@google/generative-ai";

const ai = new GoogleGenerativeAI("AIzaSyBiCk1RJm-ZpfL293S7WWwTf-8pOiexAWY");

async function main(prompt) {
  const model = ai.getGenerativeModel({ model: "gemini-2.0-flash" });
  const shortPrompt = `${prompt}. please reply in no more than 25 words`;

  const result = await model.generateContent(shortPrompt);

  //Get text result
   const responseText = result.response.text();
  const trimmed = responseText.split(" ").slice(0, 20).join(" ");


  return  trimmed;
}

export default main;
