"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

export default function ApiReferencePage() {
  return (
    <div data-testid="api-reference-page">
      <h1>API Reference</h1>
      <SwaggerUI url="/openapi.json" />
    </div>
  );
}
