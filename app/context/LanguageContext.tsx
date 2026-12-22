"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import en from "../dictionaries/en.json";
import id from "../dictionaries/id.json";

type Language = "en" | "id";
type Dictionary = typeof id;

interface LanguageContextProps {
  language: Language;
  toggleLanguage: () => void;
  dict: Dictionary;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>("id");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("purusa-lang");
      if (saved === "en" || saved === "id") {
        setLanguage(saved);
      }
    } catch {
      // Ignore storage failures (private mode, blocked storage, etc.)
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((current) => {
      const next = current === "id" ? "en" : "id";
      try {
        window.localStorage.setItem("purusa-lang", next);
      } catch {
        // Ignore storage failures (private mode, etc.)
      }
      return next;
    });
  };

  const dict = (language === "en" ? en : id) as Dictionary;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, dict }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
