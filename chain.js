// import dotenv from "dotenv";
// dotenv.config({ path: "./.env" });

// import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
// import { PromptTemplate } from "@langchain/core/prompts";
// import {LLMChain} from "@langchain/chains"

// const model=new ChatGoogleGenerativeAI({
//     model:"models/gemini-2.5-flash",
//     maxOutputTokens:2048,
//     temperature:0.7,
//     apikey:process.env.GEMINI_API_KEY
// })

// const prompt=PromptTemplate.fromTemplate(
//     "Explain the concept of {topic} to beginner"
// )
// const chain=new LLMChain({
//     llm:model,
//     prompt:prompt
// })
// const res=await chain.run("quantum computing");
// console.log("geminresponse",res);
