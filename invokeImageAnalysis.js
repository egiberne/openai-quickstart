import fs from "fs";
import OpenAI from "openai";
import { config } from "dotenv";

const openai = new OpenAI();

const imagePath = "assets/analyze.jpg";
const base64Image = fs.readFileSync(imagePath, "base64");

const response = await openai.responses.create({
  model: process.env["AI_MODEL"],
  input: [
    {
      role: "user",
      content: [
        { type: "input_text", text: "what's in this image?" },
        {
          type: "input_image",
          image_url: `data:image/jpeg;base64,${base64Image}`,
          detail: "auto",
        },
      ],
    },
  ],
});

console.log(response.output_text);