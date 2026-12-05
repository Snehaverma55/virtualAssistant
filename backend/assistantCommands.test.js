import assert from "node:assert/strict";
import test from "node:test";
import {
  detectAssistantLanguage,
  getDateTimeParts,
  getDirectAssistantIntent,
  getSupportedAppUrl,
  normalizeAssistantLanguage,
} from "./assistantCommands.js";

test("classifies common web searches and app launches", () => {
  assert.deepEqual(getDirectAssistantIntent("search for pasta on Google"), {
    type: "google_search",
    query: "pasta",
  });
  assert.deepEqual(getDirectAssistantIntent("Google search for React hooks"), {
    type: "google_search",
    query: "React hooks",
  });
  assert.deepEqual(getDirectAssistantIntent("search on Google for recipes"), {
    type: "google_search",
    query: "recipes",
  });
  assert.deepEqual(getDirectAssistantIntent("play jazz on YouTube"), {
    type: "youtube_search",
    query: "jazz",
  });
  assert.deepEqual(getDirectAssistantIntent("YouTube search for music"), {
    type: "youtube_search",
    query: "music",
  });
  assert.deepEqual(getDirectAssistantIntent("search on YouTube for cat videos"), {
    type: "youtube_search",
    query: "cat videos",
  });
  assert.equal(getDirectAssistantIntent("open Instagram").url, "https://www.instagram.com/");
  assert.equal(getDirectAssistantIntent("open calculator").type, "calculator_open");
  assert.equal(getSupportedAppUrl("इंस्टाग्राम"), "https://www.instagram.com/");
});

test("extracts a weather location and leaves unspecified locations blank", () => {
  assert.equal(getDirectAssistantIntent("weather in Paris today").location, "Paris");
  assert.equal(getDirectAssistantIntent("what is the weather").location, "");
});

test("classifies date and time questions", () => {
  assert.equal(getDirectAssistantIntent("what time is it").type, "get_time");
  assert.equal(getDirectAssistantIntent("what is today's date").type, "get_date");
  assert.equal(getDirectAssistantIntent("what day is it").type, "get_day");
});

test("formats date and time in the requested time zone", () => {
  const parts = getDateTimeParts("America/Los_Angeles");
  assert.match(parts.date, /\d{4}/);
  assert.match(parts.time, /\d{1,2}:\d{2}:\d{2}/);
  assert.ok(parts.day);
  assert.ok(parts.month);
  assert.match(parts.year, /^\d{4}$/);
});

test("detects language from writing system and normalizes browser locale hints", () => {
  assert.equal(detectAssistantLanguage("आज मौसम कैसा है?"), "hi-IN");
  assert.equal(detectAssistantLanguage("வணக்கம்"), "ta-IN");
  assert.equal(normalizeAssistantLanguage("fr-CA"), "fr-FR");
});
