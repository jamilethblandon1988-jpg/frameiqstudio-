import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Ban, Baby, Swords, Scale } from "lucide-react";

const LOGO = "https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/a5034ecdc_HalloweenHorrorYoutubeThumbnailinBlackWhiteModernStyle32.png";

const RULES = [
{ icon: Ban, text: "No sexual content", color: "#FF4D4D" },
{ icon: Baby, text: "No minors in videos", color: "#FF8800" },
{ icon: Swords, text: "No violent content", color: "#CC3300" },
{ icon: Scale, text: "No illegal content", color: "#0066FF" }];


export default function Rules() {
  const navigate = useNavigate();
  const [accepted, setAccepted] = useState(false);

  return (
    <div style={{ background: "#FFFFFF" }} className="min-h-screen flex items-center justify-center px-4 font-inter">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="w-full max-w-md">
        
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <img src="https://media.base44.com/images/public/69f5f3483b1ae8892cbd9132/726b49192_HalloweenHorrorYoutubeThumbnailinBlackWhiteModernStyle33.png"

          alt="FrameIQ Studio"
          style={{ width: "clamp(180px, 50vw, 260px)", height: "auto" }} />
          
        </div>

        {/* Card */}
        <div
          style={{ boxShadow: "0px 4px 32px rgba(0,0,0,0.07)", background: "#FFFFFF" }}
          className="rounded-2xl p-8">
          
          <h1 className="text-2xl font-bold text-gray-900 mb-1.5">Content Rules</h1>
          <p className="text-sm text-gray-400 mb-7">You must agree to our content policy to continue</p>

          <div className="space-y-3 mb-7">
            {RULES.map((rule, i) => {
              const Icon = rule.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.09, duration: 0.3 }}
                  style={{ border: "1.5px solid #F0F2F5", borderRadius: 12 }}
                  className="flex items-center gap-4 p-4 bg-[#FAFBFC]">
                  
                  <div
                    style={{
                      background: `${rule.color}14`,
                      borderRadius: 10,
                      minWidth: 40,
                      height: 40
                    }}
                    className="flex items-center justify-center">
                    
                    <Icon style={{ color: rule.color }} className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{rule.text}</span>
                </motion.div>);

            })}
          </div>

          {/* Checkbox */}
          <label className="flex items-center gap-3 mb-6 cursor-pointer">
            <Checkbox
              checked={accepted}
              onCheckedChange={(v) => setAccepted(v === true)}
              style={{ borderColor: accepted ? "#0066FF" : "#D0D5DD" }}
              className="data-[state=checked]:bg-[#0066FF] data-[state=checked]:border-[#0066FF]" />
            
            <span className="text-sm font-medium text-gray-600">I accept the content rules</span>
          </label>

          <Button
            onClick={() => navigate("/dashboard")}
            disabled={!accepted}
            style={{ background: accepted ? "#0066FF" : undefined, borderRadius: 12 }}
            className="w-full h-12 text-white text-base font-semibold hover:opacity-90 transition-opacity disabled:opacity-35">
            
            Enter Dashboard
          </Button>
        </div>
      </motion.div>
    </div>);

}