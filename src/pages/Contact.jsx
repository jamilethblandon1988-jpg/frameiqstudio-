import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const navigate = useNavigate();
  useEffect(() => { navigate("/support", { replace: true }); }, []);
  return null;
}