import React from "react";
import CodeBlock from "./CodeBlock";
import ParamsTable from "./ParamsTable";
import { ENDPOINTS } from "../data/endpoints";
import "./EndpointPage.css";

const METHOD_CLASS = { GET: "get", POST: "post", PUT: "put", DELETE: "del" };

export default function EndpointPage({ endpointId }) {
  const ep = ENDPOINTS[endpointId];

  if (!ep) {
    return (
      <div className="ep-page">
        <p style={{ color: "var(--text-muted)" }}>Endpoint not found: {endpointId}</p>
      </div>
    );
  }

  const methodCls = METHOD_CLASS[ep.method] || "post";

  return (
    <div className="ep-page">
      {/* Header */}
      <div className="ep-header">
        <h1 className="ep-title">{ep.name}</h1>
        <div className="ep-url-bar">
          <span className={`ep-method ${methodCls}`}>{ep.method}</span>
          <span className="ep-path">{ep.path}</span>
        </div>
        <p className="ep-desc">{ep.description}</p>
      </div>

      {/* Auth requirement */}
      {ep.auth && (
        <div className="callout callout-info">
          <span className="callout-icon">🔐</span>
          <div>
            <strong>Authorization Required:</strong> Include{" "}
            <code>Bearer &lt;token&gt;</code> in the Authorization header.
          </div>
        </div>
      )}

      {/* Query Params */}
      {ep.queryParams && ep.queryParams.length > 0 && (
        <div className="block">
          <div className="block-label">Query Parameters</div>
          <ParamsTable
            params={ep.queryParams.map((q) => ({
              name: q.name,
              type: "string",
              required: q.required,
              desc: q.desc,
            }))}
          />
        </div>
      )}

      {/* Body Params */}
      {ep.bodyParams && ep.bodyParams.length > 0 && (
        <div className="block">
          <div className="block-label">Body Parameters</div>
          <ParamsTable params={ep.bodyParams} />
        </div>
      )}

      {/* Request Body */}
      {ep.bodyExample && (
        <div className="block">
          <div className="block-label">Request Body</div>
          <CodeBlock code={ep.bodyExample} />
        </div>
      )}

      {/* Response */}
      {ep.responseExample && (
        <div className="block">
          <div className="block-label">Response</div>
          <CodeBlock code={ep.responseExample} />
        </div>
      )}
    </div>
  );
}
