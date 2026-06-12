import React from "react";
import "./OverviewPage.css";

const FLOW_STEPS = [
  { num: 1, title: "Authentication", desc: "Login with admin credentials to receive a Bearer token for all subsequent requests." },
  { num: 2, title: "Customer Registration", desc: "Register the borrower with personal details, PAN, Aadhaar, and loan requirements." },
  { num: 3, title: "KYC & Profile Completion", desc: "Add address, bank account, employment details, nominee, references, and bureau info." },
  { num: 4, title: "Consent & Document Upload", desc: "Capture regulatory consent and upload required KYC documents to S3." },
  { num: 5, title: "Loan Creation & Approval", desc: "Create the loan product, track status, and retrieve approval details." },
  { num: 6, title: "eSign & Disbursement", desc: "Generate eSign URL for the agreement, then initiate payment and disbursement." },
  { num: 7, title: "Repayment", desc: "Set up UPI mandate or recurring payment, and generate EMI schedule for the borrower." },
];

const CARDS = [
  { icon: "🔐", title: "Bearer Auth", desc: "All endpoints (except Login) require a Bearer token in the Authorization header." },
  { icon: "📄", title: "JSON Only", desc: "All request/response bodies use application/json unless file upload (multipart)." },
  { icon: "🔗", title: "Application ID", desc: "Most endpoints require an applicationId query param to associate data with a loan." },
];

const CATEGORIES = [
  { label: "Customer Onboarding", count: 9, color: "#60A5FA" },
  { label: "KYC & Verification",  count: 5, color: "#34D399" },
  { label: "Loan Management",     count: 6, color: "#A78BFA" },
  { label: "Documents & Reports", count: 5, color: "#FBBF24" },
  { label: "Account Aggregator",  count: 3, color: "#2DD4BF" },
  { label: "Payments",            count: 6, color: "#F87171" },
  { label: "Webhooks",            count: 1, color: "#FB923C" },
];

export default function OverviewPage({ onNavigate }) {
  return (
    <div className="overview">
      {/* Hero */}
      <div className="hero">
        <div className="hero-eyebrow">
          <span className="hero-dot" />
          API Reference
        </div>
        <h1 className="hero-title">
          Salora <span className="gradient-text">Lending API</span>
        </h1>
        <p className="hero-desc">
          A complete API suite for loan origination, disbursement, repayment, and reconciliation
          between Salora and its lending partners. Build seamless loan journeys — from customer
          registration to EMI collection.
        </p>

        {/* Base URL */}
        <div className="base-url-bar">
          <span className="base-url-label">Base URL</span>
          <span className="base-url-value">{"{{baseUrl}}"}</span>
        </div>
      </div>

      {/* Feature cards */}
      <div className="feature-cards">
        {CARDS.map((c) => (
          <div className="feature-card" key={c.title}>
            <div className="feature-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>

      {/* Category summary */}
      <div className="section-title">API Categories</div>
      <div className="category-grid">
        {CATEGORIES.map((cat) => (
          <div className="category-card" key={cat.label} style={{ "--cat-color": cat.color }}>
            <div className="cat-count">{cat.count}</div>
            <div className="cat-label">{cat.label}</div>
          </div>
        ))}
      </div>

      {/* Loan flow */}
      <div className="section-title">Loan Origination Flow</div>
      <div className="flow-list">
        {FLOW_STEPS.map((s) => (
          <div className="flow-step" key={s.num}>
            <div className="flow-num">{s.num}</div>
            <div>
              <div className="flow-title">{s.title}</div>
              <div className="flow-desc">{s.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick start CTA */}
      <div className="quick-start">
        <h3>Quick Start</h3>
        <p>Begin by authenticating your admin credentials to receive a Bearer token.</p>
        <button className="cta-btn" onClick={() => onNavigate("authentication")}>
          View Authentication →
        </button>
      </div>
    </div>
  );
}
