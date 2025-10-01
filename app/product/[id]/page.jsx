"use client";

import { use, useState } from "react";
import { useQuery } from "@apollo/client/react";
import ErrorToast from "@/components/Toasts/ErrorToast";
import { GET_CARD } from "@/graphql/queries";

export default function ProductOverview({ params }) {
  const { id } = use(params);
  const { loading, error, data } = useQuery(GET_CARD, { variables: { id } });
  const [copied, setCopied] = useState(null);

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  if (loading)
    return <p className="text-gray-400 text-center mt-8">Loading product...</p>;
  if (error)
    return <ErrorToast message={`Error loading product: ${error.message}`} />;
  if (!data?.card) return <p className="text-center mt-8">Product not found</p>;

  const card = data.card;

  const cryptoWallets = [
    { label: "Bitcoin", address: "1Geer5CbPaUGuRy5D5gD9zGDRjbtv7Vnbe" },
    {
      label: "Ethereum",
      address: "0xd0d6db022bb6ec8dd641da40ce1f7eebca560ec4",
    },
    { label: "Binance", address: "BNB Wallet / Binance Pay" },
    { label: "USDT", address: "Tether Wallet / USDT" },
  ];

  const bankCards = [
    {
      label: "Bank Transfer (IBAN)",
      details: "PK74 BAHL 561400810017 3701",
      extra: "Bank AL Habib | BIC: ABID UR REHMAN",
    },
    {
      label: "Visa Card",
      details: "PK74 BAHL 4375 8556 1400 2307",
      extra: "BIC: ABID UR REHMAN",
    },
  ];

  const localPayments = [
    {
      label: "PayPal and more",
    },

    {
      label:
        "For More Local Payment Methods, Contact Us on WhatsApp or Telegram which is given below",
    },
  ];

  const Section = ({ title, children }) => (
    <div className="mb-4">
      <h3 className="text-orange-400 font-bold text-lg mb-2 border-b border-orange-600 pb-1">
        {title}
      </h3>
      <div className="space-y-2">{children}</div>
    </div>
  );

  const PaymentItem = ({ label, value }) => (
    <div className="flex justify-between items-center bg-black/30 px-3 py-2 rounded-lg border border-gray-700 hover:border-orange-500 transition">
      <span className="text-gray-300 text-sm truncate">
        {label}: {value}
      </span>
      <button
        onClick={() => handleCopy(value, label)}
        className="ml-2 px-2 py-1 text-xs bg-orange-600 hover:bg-orange-700 text-white rounded-md"
      >
        {copied === label ? "Copied!" : "Copy"}
      </button>
    </div>
  );

  const LocalPaymentItem = ({ label }) => (
    <div className="flex justify-between items-center bg-black/30 px-3 py-2 rounded-lg border border-gray-700 hover:border-orange-500 transition">
      <span className="text-gray-300 text-sm truncate">{label}</span>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        <div className="relative bg-gradient-to-r from-orange-600/20 via-black/40 to-orange-500/10 backdrop-blur-md rounded-xl border border-orange-500 p-4 md:p-5 shadow-lg hover:shadow-xl transition duration-300">
          <h1 className="text-2xl md:text-3xl font-bold text-orange-500 mb-3 drop-shadow-md">
            {card.name}
          </h1>

          <div className="overflow-hidden rounded-lg mb-3 shadow-inner border border-orange-400">
            <img
              src={card.image}
              alt={card.name}
              className="w-full h-48 md:h-60 object-cover transform hover:scale-105 transition duration-300"
            />
          </div>

          <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center mb-2 space-y-1 md:space-y-0">
            <span className="text-gray-200 text-sm font-medium bg-black/20 px-2 py-1 rounded-lg">
              Type: <span className="font-bold">{card.type}</span>
            </span>
            <span className="text-gray-200 text-sm font-medium bg-black/20 px-2 py-1 rounded-lg">
              Device: <span className="font-bold">{card.device}</span>
            </span>
          </div>

          <p className="text-orange-400 font-bold text-xl md:text-2xl drop-shadow-lg">
            ${card.price}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <Section title="Crypto Wallets">
          {cryptoWallets.map((item) => (
            <PaymentItem
              key={item.label}
              label={item.label}
              value={item.address}
            />
          ))}
        </Section>

        <Section title="Bank & Card Payments">
          {bankCards.map((item) => (
            <PaymentItem
              key={item.label}
              label={item.label}
              value={`${item.details}${item.extra ? ` | ${item.extra}` : ""}`}
            />
          ))}
        </Section>

        <Section title="Local Payments">
          {localPayments.map((item) => (
            <LocalPaymentItem key={item.label} label={item.label} />
          ))}
        </Section>

        <div className="space-y-2">
          <a
            href="https://wa.me/+923351342892"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Contact via WhatsApp
          </a>
          <a
            href="https://t.me/alxcheatx"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Contact via Telegram
          </a>
        </div>
      </div>
    </div>
  );
}
