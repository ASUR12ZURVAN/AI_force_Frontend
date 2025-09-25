"use client";

import { useState } from 'react';

// The API key is assumed to be provided by the environment.
const apiKey = "";
const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

export const useLLM = () => {
    const generateContent = async (chatHistory) => {
        const payload = {
            contents: chatHistory.map(msg => ({
                role: msg.sender === 'user' ? 'user' : 'model',
                parts: [{ text: msg.text }]
            })),
            tools: [{ "google_search": {} }],
            systemInstruction: {
                parts: [{ text: "You are a helpful chatbot for a student solutions company. Be friendly, concise, and professional." }]
            }
        };

        let retryCount = 0;
        const maxRetries = 3;
        const baseDelay = 1000;

        while (retryCount < maxRetries) {
            try {
                const response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    throw new Error(`API error: ${response.statusText}`);
                }

                const result = await response.json();
                const text = result?.candidates?.[0]?.content?.parts?.[0]?.text || "No response found.";
                return text;

            } catch (error) {
                console.error("LLM API call failed:", error);
                retryCount++;
                if (retryCount < maxRetries) {
                    const delay = baseDelay * (2 ** (retryCount - 1));
                    await new Promise(resolve => setTimeout(resolve, delay));
                } else {
                    throw new Error("Failed to get a response from the LLM after multiple retries.");
                }
            }
        }
    };

    return { generateContent };
};
