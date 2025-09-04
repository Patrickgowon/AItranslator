import { useState, useEffect } from "react";
import Header from "../components/Header";

export default function Translator() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [detectedLang, setDetectedLang] = useState("");
  const [targetLang, setTargetLang] = useState("es");
  const [sourceLang, setSourceLang] = useState("auto");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [charCount, setCharCount] = useState(0);
  const [error, setError] = useState("");

  // Language options with flags and names
  const languages = [
    { code: "auto", name: "Auto Detect", flag: "🌐" },
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "es", name: "Spanish", flag: "🇪🇸" },
    { code: "fr", name: "French", flag: "🇫🇷" },
    { code: "de", name: "German", flag: "🇩🇪" },
    { code: "it", name: "Italian", flag: "🇮🇹" },
    { code: "pt", name: "Portuguese", flag: "🇵🇹" },
    { code: "ru", name: "Russian", flag: "🇷🇺" },
    { code: "ja", name: "Japanese", flag: "🇯🇵" },
    { code: "zh", name: "Chinese", flag: "🇨🇳" },
    { code: "ar", name: "Arabic", flag: "🇸🇦" },
    { code: "ha", name: "Hausa", flag: "🇳🇬" },
    { code: "ig", name: "Igbo", flag: "🇳🇬" },
    { code: "yo", name: "Yoruba", flag: "🇳🇬" },
  ];

  // Update character count when text changes
  useEffect(() => {
    setCharCount(text.length);
  }, [text]);

  const handleTranslate = async () => {
    if (!text.trim()) return;
    
    setLoading(true);
    setError("");
    
    try {
      let source = sourceLang;
      
      // Auto-detect language if selected
      if (sourceLang === "auto") {
        try {
          const detectRes = await fetch("https://libretranslate.de/detect", {
            method: "POST",
            headers: { 
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify({ q: text })
          });
          
          if (!detectRes.ok) {
            throw new Error(`Detection failed: ${detectRes.status}`);
          }
          
          const detectData = await detectRes.json();
          source = detectData[0]?.language || "en";
          setDetectedLang(source);
        } catch (detectError) {
          console.warn("Language detection failed, using English as default", detectError);
          source = "en";
          setDetectedLang("en");
        }
      }

      // Translate text using LibreTranslate API
      const translateRes = await fetch("https://libretranslate.de/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          q: text,
          source: source,
          target: targetLang,
          format: "text"
        })
      });
      
      if (!translateRes.ok) {
        // If the main endpoint fails, try the backup endpoint
        await handleTranslateBackup(source);
        return;
      }
      
      const translateData = await translateRes.json();
      const translatedText = translateData.translatedText;
      
      setTranslated(translatedText);
      addToHistory(text, translatedText, source);
    } catch (err) {
      console.error("Translation error:", err);
      setError("Translation failed. Please try again.");
      
      // Try backup translation method
      try {
        await handleTranslateBackup(sourceLang === "auto" ? "en" : sourceLang);
      } catch (backupErr) {
        console.error("Backup translation also failed:", backupErr);
        setTranslated("Translation service temporarily unavailable. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Backup translation function using MyMemory API
  const handleTranslateBackup = async (source) => {
    try {
      // MyMemory Translation API
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${targetLang}`
      );
      
      if (!response.ok) {
        throw new Error(`Backup translation failed: ${response.status}`);
      }
      
      const data = await response.json();
      const translatedText = data.responseData.translatedText;
      
      // Clean up HTML entities that might be returned
      const cleanText = translatedText
        .replace(/&#39;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, '&');
      
      setTranslated(cleanText);
      addToHistory(text, cleanText, source);
    } catch (err) {
      throw err; // Re-throw to be caught by the main function
    }
  };

  const addToHistory = (sourceText, translatedText, sourceLangCode) => {
    // Add to translation history
    const sourceLangName = languages.find(lang => lang.code === sourceLangCode)?.name || sourceLangCode;
    const targetLangName = languages.find(lang => lang.code === targetLang)?.name || targetLang;
    
    setHistory(prev => [
      {
        id: Date.now(),
        sourceText: sourceText,
        translatedText: translatedText,
        sourceLang: sourceLangName,
        targetLang: targetLangName,
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev.slice(0, 4) // Keep only last 5 translations
    ]);
  };

  const handleSwapLanguages = () => {
    if (sourceLang !== "auto") {
      setTargetLang(sourceLang);
      setSourceLang(targetLang);
      
      // Also swap text and translation
      setText(translated);
      setTranslated(text);
    }
  };

  const handleSpeak = (text, lang) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Try to set the language if available
      try {
        utterance.lang = lang;
      } catch (e) {
        console.log("Language not available for speech");
      }
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  const clearText = () => {
    setText("");
    setTranslated("");
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br mt-16 from-orange-50 to-amber-100 py-8 px-4">
        <Header />
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

        {/* Header */}
        
       
        
        <div className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Language Selection */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
              <select
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
              >
                {languages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>
            
            <button 
              onClick={handleSwapLanguages}
              className="p-3 bg-gray-200 hover:bg-gray-300 rounded-full transition-colors mt-6"
              disabled={sourceLang === "auto"}
              title="Swap languages"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </button>
            
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
              <select
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
              >
                {languages.filter(lang => lang.code !== "auto").map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Translation Area */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-gray-700">Text to translate</label>
                <div className="text-xs text-gray-500">{charCount} characters</div>
              </div>
              <div className="relative">
                <textarea
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 resize-none"
                  rows="5"
                  placeholder="Enter text to translate..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                {text && (
                  <button 
                    onClick={clearText}
                    className="absolute top-3 right-3 p-1 text-gray-400 hover:text-gray-600"
                    title="Clear text"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              <div className="flex justify-end">
                <button 
                  onClick={() => handleSpeak(text, sourceLang === "auto" ? detectedLang : sourceLang)}
                  disabled={!text}
                  className="p-2 text-orange-600 hover:text-orange-800 disabled:opacity-40"
                  title="Listen to text"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Output */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Translation</label>
              <div className="w-full p-4 border border-gray-300 rounded-lg bg-gray-50 min-h-[160px]">
                {loading ? (
                  <div className="flex justify-center items-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
                  </div>
                ) : translated ? (
                  <p className="text-gray-800">{translated}</p>
                ) : (
                  <p className="text-gray-400">Translation will appear here</p>
                )}
              </div>
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => handleCopy(translated)}
                  disabled={!translated}
                  className="p-2 text-orange-600 hover:text-orange-800 disabled:opacity-40"
                  title="Copy translation"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                </button>
                <button 
                  onClick={() => handleSpeak(translated, targetLang)}
                  disabled={!translated}
                  className="p-2 text-orange-600 hover:text-orange-800 disabled:opacity-40"
                  title="Listen to translation"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Translate Button */}
          <button
            onClick={handleTranslate}
            disabled={!text.trim() || loading}
            className="w-full bg-orange-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Translating...
              </span>
            ) : (
              "Translate"
            )}
          </button>

          {/* Translation History */}
          {history.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Recent Translations</h3>
              <div className="space-y-3">
                {history.map(item => (
                  <div key={item.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex justify-between text-sm text-gray-500 mb-1">
                      <span>{item.sourceLang} → {item.targetLang}</span>
                      <span>{item.timestamp}</span>
                    </div>
                    <p className="text-gray-700 font-medium">{item.sourceText}</p>
                    <p className="text-gray-600">{item.translatedText}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}