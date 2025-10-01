"use client";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Custom404() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(10);
  const [randomMessage, setRandomMessage] = useState("");

  const messageData = [
    "Oops! This page went on vacation without telling anyone.",
    "Lost? Don’t worry, even Google Maps gets confused sometimes.",
    "Error 404: Page not found... but your curiosity is impressive.",
    "Looks like you tried opening a door that doesn’t exist.",
    "This page took a coffee break. Try again later ☕",
    "Well, this is awkward... we don’t have what you’re looking for.",
    "404 alert! The page escaped into the multiverse.",
    "Are you sure you typed the right address? Because this isn’t it.",
    "This page might be hiding behind the sofa. Did you check?",
    "Congratulations, you’ve discovered a secret... a broken page.",
    "Don’t panic. Even the best explorers get lost sometimes.",
    "404 not found... but you found a great excuse to take a break.",
    "The page you seek has vanished like your weekend plans.",
    "Maybe this page never existed. Or maybe it just doesn’t like you.",
    "This isn’t the page you’re looking for. *waves hand like a Jedi*",
  ];

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * messageData.length);
    setRandomMessage(messageData[randomIndex]);

    const countdown = setInterval(() => setSeconds((prev) => prev - 1), 1000);
    const redirectTimer = setTimeout(() => router.push("/"), 10000);

    return () => {
      clearInterval(countdown);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <div className="flex h-screen items-center justify-center px-4 bg-black/90">
      <Card className="max-w-md w-full text-center p-6 space-y-4 bg-black/40 backdrop-blur-md border border-orange-500 shadow-lg rounded-2xl">
        <CardHeader>
          <div className="flex items-center justify-center">
            <motion.div
              className="w-24 h-24"
              initial={{ y: 0 }}
              animate={{ y: [0, -5, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut",
              }}
            >
              {/* Fun animated SVG */}
              <svg
                viewBox="0 0 100 100"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
              >
                <circle
                  cx="50"
                  cy="30"
                  r="14"
                  stroke="#f97316"
                  strokeWidth="2"
                  fill="none"
                />
                <circle cx="44" cy="28" r="2.5" fill="#f97316" />
                <circle cx="56" cy="28" r="2.5" fill="#f97316" />
                <path
                  d="M43 36 Q50 40 57 36"
                  stroke="#f97316"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M40 44 C40 60, 60 60, 60 44"
                  stroke="#f97316"
                  strokeWidth="2"
                  fill="none"
                />
                <line
                  x1="60"
                  y1="46"
                  x2="70"
                  y2="50"
                  stroke="#f97316"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle
                  cx="73"
                  cy="52"
                  r="6"
                  stroke="#f97316"
                  strokeWidth="1.5"
                  fill="none"
                />
                <line
                  x1="77"
                  y1="56"
                  x2="83"
                  y2="62"
                  stroke="#f97316"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <motion.text
                  x="50"
                  y="15"
                  textAnchor="middle"
                  fontSize="12"
                  fontFamily="Arial"
                  fill="#f97316"
                  animate={{ y: [0, -3, 0] }}
                  transition={{ repeat: Infinity, duration: 1.2 }}
                >
                  ?
                </motion.text>
              </svg>
            </motion.div>
          </div>
        </CardHeader>

        <CardContent>
          <h1 className="text-3xl font-extrabold mb-2 text-orange-500">
            404 - Page Not Found
          </h1>
          <p className="text-gray-200 mb-6">{randomMessage}</p>
          <p className="text-sm text-gray-400 mb-4">
            Redirecting you back home in{" "}
            <strong className="text-orange-400">
              {seconds} second{seconds !== 1 ? "s" : ""}
            </strong>
            ...
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link href="/">
              <Button className="bg-orange-500 text-black hover:bg-orange-600 cursor-pointer shadow-md transition-all duration-300">
                Go Back Home Now
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
