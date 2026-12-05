const appUrls = new Map([
  ["calculator", "https://www.google.com/search?q=calculator"],
  ["facebook", "https://www.facebook.com/"],
  ["instagram", "https://www.instagram.com/"],
  ["google", "https://www.google.com/"],
  ["youtube", "https://www.youtube.com/"],
  ["whatsapp", "https://web.whatsapp.com/"],
  ["gmail", "https://mail.google.com/"],
  ["google maps", "https://maps.google.com/"],
  ["maps", "https://maps.google.com/"],
  ["google drive", "https://drive.google.com/"],
  ["google calendar", "https://calendar.google.com/"],
  ["chatgpt", "https://chatgpt.com/"],
  ["discord", "https://discord.com/app"],
  ["tiktok", "https://www.tiktok.com/"],
  ["reddit", "https://www.reddit.com/"],
  ["twitch", "https://www.twitch.tv/"],
  ["outlook", "https://outlook.live.com/"],
  ["zoom", "https://zoom.us/"],
  ["amazon", "https://www.amazon.com/"],
  ["spotify", "https://open.spotify.com/"],
  ["netflix", "https://www.netflix.com/"],
  ["linkedin", "https://www.linkedin.com/"],
  ["twitter", "https://x.com/"],
  ["x", "https://x.com/"],
  ["इंस्टाग्राम", "https://www.instagram.com/"],
  ["फेसबुक", "https://www.facebook.com/"],
  ["यूट्यूब", "https://www.youtube.com/"],
  ["गूगल", "https://www.google.com/"],
  ["व्हाट्सएप", "https://web.whatsapp.com/"],
  ["कैलकुलेटर", "https://www.google.com/search?q=calculator"],
]);

export const assistantLanguageNames = new Map([
  ["en-US", "English"],
  ["hi-IN", "Hindi"],
  ["bn-IN", "Bengali"],
  ["ta-IN", "Tamil"],
  ["te-IN", "Telugu"],
  ["mr-IN", "Marathi"],
  ["ur-PK", "Urdu"],
  ["es-ES", "Spanish"],
  ["fr-FR", "French"],
  ["de-DE", "German"],
  ["ar-SA", "Arabic"],
  ["zh-CN", "Chinese"],
]);

export function normalizeAssistantLanguage(language) {
  if (typeof language !== "string") return "en-US";
  if (assistantLanguageNames.has(language)) return language;

  const languagePrefix = language.split("-")[0].toLowerCase();
  return (
    [...assistantLanguageNames.keys()].find(
      (supportedLanguage) =>
        supportedLanguage.split("-")[0].toLowerCase() === languagePrefix,
    ) || "en-US"
  );
}

export function detectAssistantLanguage(text, fallbackLanguage = "en-US") {
  if (/[\u0900-\u097f]/u.test(text)) return "hi-IN";
  if (/[\u0980-\u09ff]/u.test(text)) return "bn-IN";
  if (/[\u0b80-\u0bff]/u.test(text)) return "ta-IN";
  if (/[\u0c00-\u0c7f]/u.test(text)) return "te-IN";
  if (/[\u0600-\u06ff]/u.test(text)) {
    return /[ٹڈڑھژگچپ]/u.test(text) ? "ur-PK" : "ar-SA";
  }
  if (/[\u4e00-\u9fff]/u.test(text)) return "zh-CN";
  return normalizeAssistantLanguage(fallbackLanguage);
}

export function getSupportedAppUrl(appName) {
  return typeof appName === "string" ? appUrls.get(appName.trim().toLowerCase()) : undefined;
}

function cleanQuery(value) {
  return value.trim().replace(/[?.!,]+$/, "").trim();
}

export function getDirectAssistantIntent(command) {
  const normalized = command.trim();
  const lowerCommand = normalized.toLowerCase();

  const youtubeSearch = normalized.match(
    /^(?:please\s+)?(?:search(?:\s+for)?|find|look\s+up|play)\s+(.+?)\s+(?:on|in)\s+youtube[?.!]*$/i,
  );
  const youtubeSiteSearch = normalized.match(
    /^(?:please\s+)?(?:search|find|look\s+up)\s+(?:on|in)\s+youtube\s+(?:for\s+)?(.+?)[?.!]*$/i,
  );
  const youtubePrefix = normalized.match(
    /^(?:search\s+)?youtube\s+(?:(?:search\s+)?for\s+)?(.+?)[?.!]*$/i,
  );
  const googleSearch = normalized.match(
    /^(?:please\s+)?(?:search(?:\s+for)?|find|look\s+up)\s+(.+?)\s+(?:on|in)\s+google[?.!]*$/i,
  );
  const googleSiteSearch = normalized.match(
    /^(?:please\s+)?(?:search|find|look\s+up)\s+(?:on|in)\s+google\s+(?:for\s+)?(.+?)[?.!]*$/i,
  );
  const googlePrefix = normalized.match(
    /^(?:please\s+)?google\s+(?:search(?:\s+for)?\s+)?(.+?)[?.!]*$/i,
  );

  if (youtubeSearch || youtubeSiteSearch || youtubePrefix) {
    return {
      type: "youtube_search",
      query: cleanQuery((youtubeSearch || youtubeSiteSearch || youtubePrefix)[1]),
    };
  }
  if (googleSearch || googleSiteSearch) {
    return {
      type: "google_search",
      query: cleanQuery((googleSearch || googleSiteSearch)[1]),
    };
  }
  if (googlePrefix) {
    return { type: "google_search", query: cleanQuery(googlePrefix[1]) };
  }

  const weatherMatch = lowerCommand.match(/\bweather\b/);
  if (weatherMatch) {
    const locationMatch = normalized
      .slice(weatherMatch.index + weatherMatch[0].length)
      .match(/\b(?:in|for|at)\s+(.+?)(?:\s+(?:today|tonight|now|currently))?[?.!]*$/i);
    return {
      type: "weather_show",
      location: locationMatch ? cleanQuery(locationMatch[1]) : "",
    };
  }

  const appCommand = lowerCommand.match(
    /^(?:please\s+)?(?:open|launch|start|go to|visit)\s+(.+?)[?.!]*$/,
  );
  if (appCommand) {
    const appName = appCommand[1].replace(/^(?:the|my)\s+/, "").trim();
    const url = getSupportedAppUrl(appName);
    if (url) {
      return {
        type: appName === "calculator" ? "calculator_open" : "app_open",
        appName,
        url,
      };
    }
  }

  if (/\b(time|clock)\b/.test(lowerCommand)) return { type: "get_time" };
  if (/\b(date|today's date)\b/.test(lowerCommand)) return { type: "get_date" };
  if (/\b(month)\b/.test(lowerCommand)) return { type: "get_month" };
  if (/\b(year)\b/.test(lowerCommand)) return { type: "get_year" };
  if (/\b(day|weekday)\b/.test(lowerCommand)) return { type: "get_day" };

  const genericSearch = normalized.match(
    /^(?:please\s+)?(?:search(?:\s+for)?|find|look\s+up)\s+(.+?)[?.!]*$/i,
  );
  if (genericSearch) {
    return { type: "google_search", query: cleanQuery(genericSearch[1]) };
  }

  return null;
}

export function getDateTimeParts(timeZone = "UTC") {
  const now = new Date();
  const dateOptions = { timeZone };
  const datePart = (type, options) =>
    new Intl.DateTimeFormat("en-US", { ...dateOptions, ...options }).format(now);

  return {
    date: datePart("date", { month: "long", day: "numeric", year: "numeric" }),
    time: datePart("time", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
    }),
    day: datePart("day", { weekday: "long" }),
    month: datePart("month", { month: "long" }),
    year: datePart("year", { year: "numeric" }),
  };
}
