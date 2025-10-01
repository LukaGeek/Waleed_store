"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { FaTelegram } from "react-icons/fa";

export default function FAQ() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12 mt-20">
      <h1 className="text-3xl font-bold mb-8 text-center text-orange-500">
        Frequently Asked Questions
      </h1>

      <Accordion type="single" collapsible className="w-full space-y-4">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-orange-500">
            What is Waleed Store?
          </AccordionTrigger>
          <AccordionContent className="text-gray-500">
            Waleed Store is a trusted store for digital products, safe accounts,
            and tools with instant delivery.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2">
          <AccordionTrigger className="text-orange-500">
            How do I purchase a product?
          </AccordionTrigger>
          <AccordionContent className="text-gray-500">
            Browse our catalog, add items to your cart, and checkout securely.
            Delivery is instant after payment.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-3">
          <AccordionTrigger className="text-orange-500">
            Do you support Android & iOS?
          </AccordionTrigger>
          <AccordionContent className="text-gray-500">
            Yes. Products clearly list platform support (Android, iOS, or both).
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-4">
          <AccordionTrigger className="text-orange-500">
            What payment methods are accepted?
          </AccordionTrigger>
          <AccordionContent className="text-gray-500">
            We accept: Binance | PayPal | International Bank Transfer | Vodacash
            | GCash | Skrill | Visa Card | Mastercard | Bank Transfer | Alinma
            Bank | Asiacell | Neteller | Transference | PIX | Dana | Easy Paisa
            | Jazz Cash | UPI | PhonePe | iTunes | All Crypto | Binance Gift
            Cards | iTunes Gift Card | Papara | FIB | FastPay | Iraq Mastercard
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-5">
          <AccordionTrigger className="text-orange-500">
            How can I contact support?
          </AccordionTrigger>
          <AccordionContent className="text-gray-500">
            Currently support is original seller. Message him on telegram
            <Link
              href="https://t.me/alxcheatx"
              className={buttonVariants({
                variant: "default",
                size: "default",
              })}
            >
              <FaTelegram />
            </Link>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
