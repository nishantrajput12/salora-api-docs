import React from "react";
import CodeBlock from "./CodeBlock";
import ParamsTable from "./ParamsTable";
import { ENDPOINTS } from "../data/endpoints";
import "./EndpointPage.css";

export default function AuthPage() {
  const ep = ENDPOINTS["authentication"];

  return (
    <div className="ep-page">
      {/* Header */}
      <div className="ep-header">
        <h1 className="ep-title">Authentication</h1>
        <div className="ep-url-bar">
          <span className="ep-method post">{ep.method}</span>
          <span className="ep-path">{ep.path}</span>
        </div>
        <p className="ep-desc">{ep.description}</p>
      </div>

      {/* Info callout */}
      <div className="callout callout-info">
        <span className="callout-icon">ℹ️</span>
        <div>
          <strong>Token Usage:</strong> Include the token as{" "}
          <code>Authorization: Bearer &lt;token&gt;</code> in all protected endpoints.
        </div>
      </div>

      {/* Auth cards */}
      <div className="auth-cards">
        <div className="auth-card">
          <div className="auth-card-icon">🔑</div>
          <h4>Credentials Provided By</h4>
          <p>Salora provides each partner with a unique <strong>userName</strong> and <strong>password</strong>.</p>
        </div>
        <div className="auth-card">
          <div className="auth-card-icon">⏱️</div>
          <h4>Token Validity</h4>
          <p>Tokens are long-lived JWTs. Re-authenticate if you receive a <strong>401 Unauthorized</strong>.</p>
        </div>
      </div>

      {/* Params */}
      <div className="block">
        <div className="block-label">Request Body Parameters</div>
        <ParamsTable params={ep.bodyParams} />
      </div>

      {/* Request */}
      <div className="block">
        <div className="block-label">Request Body</div>
        <CodeBlock code={ep.bodyExample} />
      </div>

      {/* Response */}
      <div className="block">
        <div className="block-label">Response</div>
        <CodeBlock code={ep.responseExample} />
      </div>
    </div>
  );
}
