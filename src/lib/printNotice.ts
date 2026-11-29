import { Notice } from "@/data/rguktData";
import { linkifyEscapedHtml } from "@/lib/linkify";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Prints a notice as a clean, A4 PDF-style official circular with repeating
 * RGUKT RK Valley letterhead header and bottom footer on every page.
 */
export function printNoticeCircular(notice: Notice, formattedDate: string): void {
  const origin = window.location.origin;
  const logoUrl = `${origin}/images/logo.png`;

  const title = escapeHtml(notice.title || "Official Notice");
  const category = escapeHtml(notice.category || "General");
  const date = escapeHtml(formattedDate || notice.date || "");
  const body = linkifyEscapedHtml(
    escapeHtml(
      notice.summary ||
        "Please refer to the attached official circular PDF for comprehensive guidelines, schedules, and instructions."
    )
  ).replace(/\n/g, "<br />");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title} - RGUKT RK Valley</title>
  <style>
    @page {
      size: A4;
      margin: 16mm 14mm 14mm 14mm;
    }
    * {
      box-sizing: border-box;
    }
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      font-family: "Segoe UI", Arial, Helvetica, sans-serif;
      color: #111827;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .print-layout-table {
      width: 100%;
      border-collapse: collapse;
    }
    .print-layout-table thead {
      display: table-header-group;
    }
    .print-layout-table tfoot {
      display: table-footer-group;
    }
    .print-layout-table td {
      padding: 0 24px;
    }
    .print-layout-table thead td {
      padding-top: 6px;
      padding-bottom: 16px;
    }
    .print-layout-table tbody td {
      padding-top: 6px;
      padding-bottom: 12px;
    }
    .doc-header {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 6px 0 14px;
      border-bottom: 2px solid #7a0019;
      margin-bottom: 0;
    }
    .doc-logo {
      width: 56px;
      height: 56px;
      object-fit: contain;
      flex-shrink: 0;
    }
    .doc-univ-text {
      flex: 1;
      min-width: 0;
      text-align: center;
    }
    .doc-univ-title {
      margin: 0;
      font-size: 14px;
      font-weight: 800;
      line-height: 1.3;
      letter-spacing: 0.2px;
      color: #7a0019;
      text-transform: uppercase;
    }
    .doc-univ-act {
      margin: 3px 0 2px;
      font-size: 11px;
      color: #374151;
    }
    .doc-univ-addr {
      margin: 0;
      font-size: 10.5px;
      color: #4b5563;
    }
    .doc-meta-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12.5px;
      color: #374151;
      margin-bottom: 18px;
    }
    .doc-badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: #7a0019;
      background: #fdf2f4;
      border: 1px solid #e5b8c2;
      padding: 3px 10px;
      border-radius: 4px;
    }
    .doc-circular-heading {
      text-align: center;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      text-decoration: underline;
      text-underline-offset: 4px;
      color: #111827;
      margin: 0 0 18px;
    }
    .doc-subject {
      font-size: 15.5px;
      font-weight: 700;
      line-height: 1.45;
      color: #111827;
      margin: 0 0 16px;
    }
    .doc-body {
      font-size: 13.5px;
      line-height: 1.8;
      color: #1f2937;
      text-align: justify;
    }
    .doc-footer-spacer {
      height: 84px;
    }
    .doc-footer-fixed {
      position: fixed;
      bottom: 6px;
      left: 24px;
      right: 24px;
      padding-top: 12px;
      padding-bottom: 6px;
      border-top: 1px solid #d1d5db;
      background: #ffffff;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      font-size: 11.5px;
      color: #4b5563;
    }
    .doc-sign {
      text-align: right;
      color: #111827;
    }
    .doc-sign strong {
      display: block;
      font-size: 12.5px;
      color: #7a0019;
      margin-bottom: 2px;
    }
  </style>
</head>
<body>
  <table class="print-layout-table">
    <thead>
      <tr>
        <td>
          <header class="doc-header">
            <img src="${logoUrl}" alt="RGUKT Logo" class="doc-logo" />
            <div class="doc-univ-text">
              <h1 class="doc-univ-title">RAJIV GANDHI UNIVERSITY OF KNOWLEDGE TECHNOLOGIES – R.K.VALLEY</h1>
              <p class="doc-univ-act">(Constituted under the Act 18 of 2008, Govt. of Andhra Pradesh)</p>
              <p class="doc-univ-addr">RK Valley (Idupulapaya), Vempalli (M), Y.S.R. Kadapa Dist., Andhra Pradesh - 516330</p>
            </div>
          </header>
        </td>
      </tr>
    </thead>

    <tfoot>
      <tr>
        <td>
          <div class="doc-footer-spacer"></div>
        </td>
      </tr>
    </tfoot>

    <tbody>
      <tr>
        <td>
          <div class="doc-meta-row">
            <div><span class="doc-badge">${category}</span></div>
            <div><strong>Date:</strong> ${date}</div>
          </div>

          <h2 class="doc-circular-heading">${notice.urgent ? "Urgent Circular / Notice" : "Official Circular / Notice"}</h2>

          <p class="doc-subject">Sub: ${title}</p>

          <div class="doc-body">${body}</div>
        </td>
      </tr>
    </tbody>
  </table>

  <footer class="doc-footer-fixed">
    <div>RGUKT – RK Valley Official Portal</div>
    <div class="doc-sign">
      <strong>Sd/-</strong>
      Office of the Director / Dean Academics<br />
      RGUKT RK Valley Campus
    </div>
  </footer>
</body>
</html>`;

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
  if (!doc || !iframe.contentWindow) {
    document.body.removeChild(iframe);
    return;
  }

  doc.open();
  doc.write(html);
  doc.close();

  let printed = false;
  const triggerPrint = () => {
    if (printed) return;
    printed = true;
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 1000);
  };

  iframe.onload = () => {
    setTimeout(triggerPrint, 150);
  };

  setTimeout(triggerPrint, 500);
}
