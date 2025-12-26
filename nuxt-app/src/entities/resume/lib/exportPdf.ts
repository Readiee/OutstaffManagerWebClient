/**
 * Export an HTML element to PDF using the browser's native print dialog.
 * This approach avoids compatibility issues with modern CSS features like oklch().
 */
export async function exportElementToPdf(el: HTMLElement, filename = 'resume.pdf') {
  if (!el) return;

  try {
    // Create a hidden iframe to isolate the print content
    const printFrame = document.createElement('iframe');
    printFrame.style.position = 'fixed';
    printFrame.style.top = '0';
    printFrame.style.left = '0';
    printFrame.style.width = '100%';
    printFrame.style.height = '100%';
    printFrame.style.opacity = '0';
    printFrame.style.pointerEvents = 'none';
    printFrame.style.zIndex = '-9999';
    
    document.body.appendChild(printFrame);

    // Get the iframe document
    const frameDoc = printFrame.contentDocument || printFrame.contentWindow?.document;
    if (!frameDoc) {
      throw new Error('Could not access iframe document');
    }

    // Clone the element to print
    const clone = el.cloneNode(true) as HTMLElement;
    
    // Build the print document
    frameDoc.open();
    frameDoc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${filename.replace('.pdf', '')}</title>
          <style>
            @page {
              size: A4;
              margin: 15mm;
              /* Hide browser headers and footers */
              margin-top: 0;
              margin-bottom: 0;
            }
            
            @page :first {
              margin-top: 15mm;
            }
            
            * {
              box-sizing: border-box;
            }
            
            body {
              margin: 0;
              padding: 0;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
              line-height: 1.5;
              color: #000;
              background: white;
            }

            @media print {
              * {
                -webkit-print-color-adjust: exact !important;
                print-color-adjust: exact !important;
                -webkit-user-select: text !important;
                user-select: text !important;
              }
              body {
                background: white;
              }
              
              /* Hide elements that shouldn't print */
              button, 
              [class*="print:hidden"],
              nav,
              .no-print {
                display: none !important;
              }
              
              /* Ensure proper page breaks */
              .page-break-before {
                page-break-before: always;
              }
              
              .page-break-after {
                page-break-after: always;
              }
              
              .page-break-avoid {
                page-break-inside: avoid;
              }
            }
          </style>
        </head>
        <body></body>
      </html>
    `);
    frameDoc.close();

    // Copy all stylesheets (this will include resolved CSS from the main document)
    const stylesheets = Array.from(document.styleSheets);
    for (const sheet of stylesheets) {
      try {
        let cssText = '';
        
        // Try to read the stylesheet rules
        if (sheet.cssRules) {
          for (let i = 0; i < sheet.cssRules.length; i++) {
            cssText += sheet.cssRules[i].cssText + '\n';
          }
          
          // Inject the styles into the iframe
          const style = frameDoc.createElement('style');
          style.textContent = cssText;
          frameDoc.head.appendChild(style);
        }
      } catch (e) {
        // CORS error - try to link the external stylesheet instead
        if (sheet.href) {
          const link = frameDoc.createElement('link');
          link.rel = 'stylesheet';
          link.href = sheet.href;
          frameDoc.head.appendChild(link);
        }
      }
    }

    // Append the cloned content
    frameDoc.body.appendChild(clone);

    // Wait a bit for styles to apply
    await new Promise(resolve => setTimeout(resolve, 500));

    // Trigger print dialog
    printFrame.contentWindow?.print();

    // Clean up after a delay (to allow print dialog to open)
    setTimeout(() => {
      document.body.removeChild(printFrame);
    }, 1000);

  } catch (e) {
    console.error('PDF export failed', e);
    alert('Не удалось экспортировать PDF. Пожалуйста, попробуйте ещё раз.');
  }
}
