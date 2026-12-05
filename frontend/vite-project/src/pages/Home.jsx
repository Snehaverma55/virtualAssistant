import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import defaultAssistantImage from "../assets/hero.png";

function Home() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isConversationActive, setIsConversationActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [assistantStatus, setAssistantStatus] = useState(
    "Start a conversation and I will answer out loud.",
  );
  const [assistantError, setAssistantError] = useState("");
  const recognitionRef = useRef(null);
  const recognitionRunningRef = useRef(false);
  const conversationActiveRef = useRef(false);
  const isProcessingRef = useRef(false);
  const isSpeakingRef = useRef(false);
  const restartTimerRef = useRef(null);
  const sendCommandRef = useRef(null);
  const startListeningRef = useRef(null);
  const assistantImage = state?.assistantImage || defaultAssistantImage;
  const assistantName = state?.assistantName?.trim() || "your assistant";
  const browserLanguage =
    typeof navigator !== "undefined" ? navigator.language || "en-US" : "en-US";

  async function handleLogout() {
    setLogoutError("");
    setIsLoggingOut(true);

    try {
      const response = await fetch("/api/auth/logout", {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Could not log out. Please try again.");
      }

      navigate("/signin", { replace: true });
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : "Could not log out. Please try again.",
      );
    } finally {
      setIsLoggingOut(false);
    }
  }

  function resumeListening() {
    if (!conversationActiveRef.current) return;
    setAssistantStatus("Listening...");
    restartTimerRef.current = window.setTimeout(() => {
      if (conversationActiveRef.current && !isProcessingRef.current) {
        startListeningRef.current?.();
      }
    }, 350);
  }

  function speak(text, onEnd, locale = browserLanguage) {
    if (
      !text ||
      !("speechSynthesis" in window) ||
      typeof window.SpeechSynthesisUtterance === "undefined"
    ) {
      onEnd?.();
      return;
    }

    window.speechSynthesis.cancel();
    isSpeakingRef.current = true;
    setAssistantStatus("Speaking...");
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.rate = 1;
    const languagePrefix = locale.split("-")[0].toLowerCase();
    const voices = window.speechSynthesis.getVoices();
    utterance.voice =
      voices.find((voice) => voice.lang.toLowerCase() === locale.toLowerCase()) ||
      voices.find((voice) => voice.lang.toLowerCase().startsWith(`${languagePrefix}-`)) ||
      null;
    let hasEnded = false;
    const finishSpeaking = () => {
      if (hasEnded) return;
      hasEnded = true;
      isSpeakingRef.current = false;
      onEnd?.();
    };
    utterance.onend = finishSpeaking;
    utterance.onerror = finishSpeaking;
    window.speechSynthesis.speak(utterance);
  }

  const requestLocation = () =>
    new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(null);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        ({ coords }) =>
          resolve({ latitude: coords.latitude, longitude: coords.longitude }),
        () => resolve(null),
        { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 },
      );
    });

  async function sendCommand(command) {
    const trimmedCommand = command.trim();
    if (!trimmedCommand || isProcessingRef.current) return;

    isProcessingRef.current = true;
    setIsSending(true);
    setAssistantError("");
    setAssistantStatus("Thinking...");

    try {
      const needsLocation =
        /\bweather\b/i.test(trimmedCommand) &&
        !/\bweather\b.*\b(?:in|for|at)\s+\S+/i.test(trimmedCommand);
      const coordinates = needsLocation ? await requestLocation() : null;
      const response = await fetch("/api/user/asktoassistant", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          command: trimmedCommand,
          userName: state?.userName,
          assistantName: state?.assistantName,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          languageHint: browserLanguage,
          ...coordinates,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "I could not answer that.");
      }

      const answer = data.response || "I am sorry, I could not answer that.";
      if (data.url) {
        const destination = window.open(data.url, "_blank");
        if (destination) {
          destination.opener = null;
          speak(answer, resumeListening, data.language || browserLanguage);
        } else {
          speak(
            answer,
            () => window.location.assign(data.url),
            data.language || browserLanguage,
          );
        }
      } else {
        speak(answer, resumeListening, data.language || browserLanguage);
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "I could not answer that. Please try again.";
      setAssistantError(message);
      speak(message, resumeListening);
    } finally {
      isProcessingRef.current = false;
      setIsSending(false);
    }
  }
  sendCommandRef.current = sendCommand;

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return undefined;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const transcript =
        event.results[event.results.length - 1]?.[0]?.transcript?.trim();
      if (transcript) sendCommandRef.current?.(transcript);
    };
    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        conversationActiveRef.current = false;
        setIsConversationActive(false);
        setAssistantError("Allow microphone access, then start a conversation again.");
        setAssistantStatus("Microphone access is needed for voice conversations.");
      } else if (event.error !== "aborted" && event.error !== "no-speech") {
        setAssistantError("I could not hear that. Please try again.");
      }
    };
    recognition.onend = () => {
      recognitionRunningRef.current = false;
      setIsListening(false);
      if (
        conversationActiveRef.current &&
        !isProcessingRef.current &&
        !isSpeakingRef.current
      ) {
        restartTimerRef.current = window.setTimeout(() => {
          startListeningRef.current?.();
        }, 700);
      }
    };
    recognitionRef.current = recognition;

    return () => {
      conversationActiveRef.current = false;
      window.clearTimeout(restartTimerRef.current);
      if (recognitionRunningRef.current) recognition.abort();
      window.speechSynthesis?.cancel();
      recognitionRef.current = null;
    };
  }, []);

  function startListening() {
    const recognition = recognitionRef.current;
    if (
      !recognition ||
      !conversationActiveRef.current ||
      isProcessingRef.current ||
      isSpeakingRef.current
    ) {
      return;
    }

    try {
      recognition.lang = browserLanguage;
      recognition.start();
      recognitionRunningRef.current = true;
      setIsListening(true);
      setAssistantStatus("Listening...");
    } catch {
      setIsListening(false);
      setAssistantError("I could not start the microphone. Please try again.");
    }
  }
  startListeningRef.current = startListening;

  function toggleConversation() {
    setAssistantError("");
    window.clearTimeout(restartTimerRef.current);

    if (conversationActiveRef.current) {
      conversationActiveRef.current = false;
      setIsConversationActive(false);
      if (recognitionRunningRef.current) {
        recognitionRunningRef.current = false;
        recognitionRef.current?.stop();
      }
      setIsListening(false);
      window.speechSynthesis?.cancel();
      isSpeakingRef.current = false;
      setAssistantStatus("Conversation paused.");
      return;
    }

    if (!recognitionRef.current) {
      setAssistantError("Voice recognition is not supported in this browser.");
      setAssistantStatus("Try a browser that supports voice input, such as Chrome.");
      return;
    }

    conversationActiveRef.current = true;
    setIsConversationActive(true);
    const greeting = `Hello, I'm ${assistantName}. How can I help you?`;
    speak(greeting, resumeListening);
  }

  return (
    <main className="relative flex min-h-screen min-h-[100svh] flex-col overflow-x-hidden bg-gradient-to-b from-[#030529] via-[#03031b] to-black text-white">
      <header className="relative z-20 mx-auto flex w-full max-w-7xl flex-wrap justify-end gap-2 px-4 pt-4 sm:gap-3 sm:px-6 sm:pt-6">
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="min-h-10 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 shadow-sm transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-wait disabled:opacity-70 sm:px-5 sm:text-sm"
        >
          {isLoggingOut ? "Logging out..." : "Log Out"}
        </button>
        <Link
          to="/customize"
          state={{ assistantImage, userName: state?.userName }}
          className="inline-flex min-h-10 items-center justify-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 shadow-sm transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:px-5 sm:text-sm"
        >
          Customize assistant
        </Link>
      </header>

      {(logoutError || assistantError) && (
        <div className="relative z-10 mx-auto mt-3 w-full max-w-xl px-4 text-center">
          <p role="alert" className="text-sm text-rose-200">
            {logoutError || assistantError}
          </p>
        </div>
      )}

      <section className="flex flex-1 items-center justify-center px-4 pb-8 pt-5 sm:px-8">
        <div className="flex w-full max-w-xl flex-col items-center text-center">
          <div
            className={`relative mx-auto w-[min(58vw,15rem)] sm:w-56 md:w-64 ${
              isListening ? "drop-shadow-[0_0_26px_rgba(34,211,238,0.55)]" : ""
            }`}
          >
            {isListening && (
              <span
                aria-hidden="true"
                className="absolute -inset-3 animate-pulse rounded-[2rem] border border-cyan-200/40"
              />
            )}
            <img
              src={assistantImage}
              alt={`${assistantName} assistant`}
              className="relative aspect-[2/3] max-h-[45svh] w-full rounded-2xl object-cover shadow-2xl shadow-cyan-950/30"
            />
          </div>
          <p className="mt-4 text-base font-semibold text-white sm:text-lg">
            I&apos;m {assistantName}
          </p>
          <p
            className="mt-2 min-h-6 max-w-md text-sm text-cyan-100/80"
            role="status"
            aria-live="polite"
          >
            {isSending ? "Thinking..." : assistantStatus}
          </p>

          <button
            type="button"
            onClick={toggleConversation}
            className={`mt-6 inline-flex min-h-14 w-full max-w-xs items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-bold shadow-lg transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
              isConversationActive
                ? "bg-rose-400 text-slate-950 shadow-rose-950/30 hover:bg-rose-300"
                : "bg-cyan-300 text-slate-950 shadow-cyan-950/40 hover:bg-cyan-200"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              {isConversationActive ? (
                <rect x="6" y="6" width="12" height="12" rx="2" />
              ) : (
                <>
                  <rect x="9" y="2" width="6" height="12" rx="3" />
                  <path d="M5 10v2a7 7 0 0014 0v-2M12 19v3m-4 0h8" />
                </>
              )}
            </svg>
            {isConversationActive ? "Stop conversation" : "Start talking"}
          </button>
          <p className="mt-3 max-w-sm text-xs leading-5 text-white/55">
            {isListening
              ? "Speak naturally. Your assistant will reply out loud."
              : "Tap once to begin a hands-free voice conversation."}
          </p>
        </div>
      </section>
    </main>
  );
}

export default Home;
