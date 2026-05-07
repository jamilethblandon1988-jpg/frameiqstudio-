import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const LOGO = "https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/c3a33d158_HalloweenHorrorYoutubeThumbnailinBlackWhiteModernStyle32.png";

const LANGUAGES = [
{ code: "en", label: "English", flag: "🇺🇸" },
{ code: "es", label: "Spanish", flag: "🇪🇸" },
{ code: "pt", label: "Portuguese (Brazil)", flag: "🇧🇷" },
{ code: "fr", label: "French", flag: "🇫🇷" },
{ code: "de", label: "German", flag: "🇩🇪" },
{ code: "it", label: "Italian", flag: "🇮🇹" },
{ code: "hi", label: "Hindi", flag: "🇮🇳" },
{ code: "ar", label: "Arabic", flag: "🇸🇦" },
{ code: "ja", label: "Japanese", flag: "🇯🇵" },
{ code: "ko", label: "Korean", flag: "🇰🇷" },
{ code: "zh", label: "Chinese (Simplified)", flag: "🇨🇳" }];


export default function LanguageSelection() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("");

  return (
    <div style={{ background: "#F7F9FC" }} className="min-h-screen flex items-center justify-center px-4 py-10 font-inter">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md flex flex-col items-center">
        
        {/* Logo */}
        <img src="https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/726b49192_HalloweenHorrorYoutubeThumbnailinBlackWhiteModernStyle33.png"

        alt="FrameIQ Studio"
        style={{ width: "clamp(240px, 60vw, 380px)", height: "auto", marginBottom: 32 }} />
        

        {/* Card */}
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 20,
            boxShadow: "0px 4px 28px rgba(0,0,0,0.07)",
            border: "1px solid #EAF0F8",
            width: "100%",
            padding: "32px 28px"
          }}>
          
          <h1
            style={{ fontSize: 22, fontWeight: 800, color: "#0F1A2E", marginBottom: 4 }}>
            
            Choose your language
          </h1>
          <p style={{ fontSize: 14, color: "#7A8BA6", marginBottom: 24 }}>
            Select your preferred interface language
          </p>

          {/* Language list */}
          <div className="space-y-2 mb-7 max-h-72 overflow-y-auto pr-1">
            {LANGUAGES.map((lang, i) => {
              const isSelected = selected === lang.code;
              return (
                <motion.button
                  key={lang.code}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setSelected(lang.code)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "11px 14px",
                    borderRadius: 12,
                    border: isSelected ? "2px solid #1A6CFF" : "1.5px solid #EAF0F8",
                    background: isSelected ? "rgba(26,108,255,0.05)" : "#FAFBFD",
                    cursor: "pointer",
                    transition: "all 0.18s ease",
                    outline: "none"
                  }}>
                  
                  <span style={{ fontSize: 20, lineHeight: 1 }}>{lang.flag}</span>
                  <span
                    style={{
                      flex: 1,
                      textAlign: "left",
                      fontSize: 14,
                      fontWeight: isSelected ? 600 : 500,
                      color: isSelected ? "#1A6CFF" : "#2D3A4D"
                    }}>
                    
                    {lang.label}
                  </span>
                  {isSelected &&
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: "#1A6CFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                    
                      <Check style={{ width: 11, height: 11, color: "#fff" }} />
                    </div>
                  }
                </motion.button>);

            })}
          </div>

          <Button
            onClick={() => { localStorage.setItem("appLanguage", selected); navigate("/landing"); }}
            disabled={!selected}
            style={{
              background: selected ? "#1A6CFF" : undefined,
              borderRadius: 12,
              height: 48,
              fontSize: 15,
              fontWeight: 600,
              width: "100%",
              letterSpacing: "0.01em"
            }}
            className="text-white hover:opacity-90 transition-opacity disabled:opacity-35">
            
            Continue
          </Button>
        </div>
      </motion.div>
    </div>);

}