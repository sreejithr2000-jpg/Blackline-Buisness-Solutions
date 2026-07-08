"use client";

import { useState } from "react";
import { serviceOptions } from "@/lib/content";

type Role = "buyer" | "vendor";
type Option = {
  label: string;
  next?: NodeKey;
  role?: Role;
  service?: string;
  handoff?: boolean;
  scrollTo?: string;
};
type NodeKey = "start" | "buyArea" | "vendArea";
type BotNode = { msg: string; options: Option[] };

const tree: Record<NodeKey, BotNode> = {
  start: {
    msg: "Hi 👋 What brings you to Blackline today?",
    options: [
      { label: "I want to buy or hire a service", next: "buyArea", role: "buyer" },
      { label: "I'm a supplier / vendor", next: "vendArea", role: "vendor" },
      { label: "Just exploring", scrollTo: "#services" },
    ],
  },
  buyArea: {
    msg: "Great — which area can we help with?",
    options: [
      { label: "Enterprise IT & Cybersecurity", role: "buyer", service: serviceOptions[0], handoff: true },
      { label: "Construction Supplies", role: "buyer", service: serviceOptions[1], handoff: true },
      { label: "Industrial Supplies", role: "buyer", service: serviceOptions[2], handoff: true },
    ],
  },
  vendArea: {
    msg: "Perfect — what do you supply?",
    options: [
      { label: "IT / Security", role: "vendor", service: serviceOptions[0], handoff: true },
      { label: "Construction materials", role: "vendor", service: serviceOptions[1], handoff: true },
      { label: "Industrial goods", role: "vendor", service: serviceOptions[2], handoff: true },
    ],
  },
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [node, setNode] = useState<NodeKey>("start");

  function choose(opt: Option) {
    if (opt.scrollTo) {
      document.querySelector(opt.scrollTo)?.scrollIntoView({ behavior: "smooth" });
      reset();
      return;
    }
    if (opt.handoff) {
      window.dispatchEvent(
        new CustomEvent("bl:prefill", {
          detail: { role: opt.role, service: opt.service },
        })
      );
      document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
      reset();
      return;
    }
    if (opt.next) setNode(opt.next);
  }

  function reset() {
    setOpen(false);
    setNode("start");
  }

  const current = tree[node];

  return (
    <>
      <button
        className="bot-launch"
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <svg viewBox="0 0 24 24">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24">
            <path d="M4 5h16v11H8l-4 4V5z" />
          </svg>
        )}
      </button>

      {open && (
        <div className="bot-panel" role="dialog" aria-label="Blackline assistant">
          <div className="bot-head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/blackline-mark.png" alt="" />
            <span>
              <b>Blackline</b>
              <span>How can we route you?</span>
            </span>
            <button className="bot-close" aria-label="Close chat" onClick={reset}>
              ×
            </button>
          </div>
          <div className="bot-body">
            <div className="bot-msg">{current.msg}</div>
            <div className="bot-opts">
              {current.options.map((o) => (
                <button
                  key={o.label}
                  className="bot-opt"
                  onClick={() => choose(o)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
