import dotenv from "dotenv";
dotenv.config();

import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { SerpAPI } from "@langchain/community/tools/serpapi";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { MemorySaver } from "@langchain/langgraph";

const model = new ChatGoogleGenerativeAI({
  model: "models/gemini-2.5-flash",
  temperature: 0.7,
  maxOutputTokens: 2048,
  apiKey: process.env.GOOGLE_API_KEY,
});

const searchTool = new SerpAPI(process.env.SERPAPI_API_KEY, {
  location: "India",
});

const agent = createReactAgent({
  llm: model,
  tools: [searchTool],
  checkpointSaver: new MemorySaver(),
});

const result = await agent.invoke(
  {
    messages: [
      {
        role: "user",
        content: "What is the latest news about ISRO?",
      },
    ],
  },
  {
    configurable: {
      thread_id: "isro-news-thread-1",
    },
  }
);

console.log(
  "Final Output:",
  result.messages[result.messages.length - 1].content
);
