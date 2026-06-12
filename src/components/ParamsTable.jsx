import React from "react";
import "./ParamsTable.css";

export default function ParamsTable({ params }) {
  if (!params || params.length === 0) return null;
  return (
    <table className="params-table">
      <thead>
        <tr>
          <th>Parameter</th>
          <th>Type</th>
          <th>Required</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {params.map((p) => (
          <tr key={p.name}>
            <td><code className="param-name">{p.name}</code></td>
            <td><span className="type-badge">{p.type || "string"}</span></td>
            <td>
              <span className={`req-badge ${p.required ? "req-yes" : "req-no"}`}>
                {p.required ? "Required" : "Optional"}
              </span>
            </td>
            <td className="param-desc">{p.desc}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
