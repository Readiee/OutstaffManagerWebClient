export async function exportElementToPdf(el: HTMLElement, filename = 'resume.pdf') {
  if (!el) return;

  // load html2pdf.js bundle from CDN if not already present
  const ensureLib = () => new Promise<void>((resolve, reject) => {
    if (typeof (window as any).html2pdf !== 'undefined') return resolve();
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load html2pdf.js'));
    document.head.appendChild(script);
  });

  // Helper to read invalid oklch or vars and bake in resolved RGB
  const sanitizeForExport = (sourceEl: HTMLElement): HTMLElement => {
    const clone = sourceEl.cloneNode(true) as HTMLElement;
    
    const processNode = (original: Element, cloned: Element) => {
      const computed = window.getComputedStyle(original);
      const style = (cloned as HTMLElement).style;
      
      if (style) {
        const colorProps = [
          'color', 'background-color', 'background-image',
          'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color',
          'box-shadow', 'text-shadow',
          'fill', 'stroke'
        ];

        for (const prop of colorProps) {
          const val = computed.getPropertyValue(prop);
          if (val) {
            if (val.includes('oklch')) {
              // If browser returns oklch, we can't let html2canvas see it.
              // Try to fallback to a safe color. Ideally we would want the real color.
              // But 'oklch' support in JS runtime conversion is heavy.
              // As a workaround, we set it to 'transparent' or black to avoid crash.
              // Better logic: try to ask browser for RGB?
              // `computed.color` often returns resolved. 
              // If it's still oklch, the browser really wants it.
              // For now, prevent crash:
              console.warn(`Found oklch in computed style for ${prop}, replacing with fallback`);
              // Try to find if there is a srgb equivalent already exposed? No.
              style.setProperty(prop, 'rgb(0, 0, 0)', 'important'); 
            } else if (val !== 'none' && val !== 'transparent') {
              style.setProperty(prop, val, 'important');
            }
          }
        }
      }

      const origChildren = original.children;
      const clonedChildren = cloned.children;
      if (origChildren.length === clonedChildren.length) {
        for (let i = 0; i < origChildren.length; i++) {
          const childOrig = origChildren[i];
          const childClone = clonedChildren[i];
          if (childOrig && childClone) {
            processNode(childOrig, childClone);
          }
        }
      }
    };

    processNode(sourceEl, clone);
    return clone;
  };

  // Helper to collect and sanitize all document styles
  const getSanitizedStyles = () => {
    let cssText = '';
    const sheets = Array.from(document.styleSheets);
    
    for (const sheet of sheets) {
      try {
        // Provide a fallback if accessing cssRules fails (CORS)
        let rules: CSSRuleList | null = null;
        try {
            rules = sheet.cssRules;
        } catch (e) {
            // ignore CORS error
        }

        if (rules) {
            for (let i = 0; i < rules.length; i++) {
                const ruleText = rules[i].cssText;
                // Recursive lazy regex to catch balanced parens is hard.
                // Simple workaround: if 'oklch' is present, replace the whole value with black?
                // Or try to replace `oklch(...)`.
                // A safer regex that handles (some) nesting:
                // /oklch\((?:[^)(]+|\((?:[^)(]+|\([^)(]*\))*\))*\)/g
                
                if (ruleText.includes('oklch')) {
                     // Replace all occurrences of oklch(...) with rgb(0,0,0)
                     // Using a slightly smarter regex to handle basic nesting like calc()
                     const sanitized = ruleText.replace(/oklch\((?:[^)(]|\([^)(]*\))*\)/gi, 'rgb(0, 0, 0)');
                     // If it still has oklch (deep nesting), brute force it
                     if (sanitized.includes('oklch')) {
                         cssText += sanitized.replace(/oklch\([^)]+\)/gi, 'rgb(0, 0, 0)') + '\n';
                     } else {
                         cssText += sanitized + '\n';
                     }
                } else {
                     cssText += ruleText + '\n';
                }
            }
        }
      } catch (e) {
        console.warn('Error processing stylesheet', sheet.href, e);
      }
    }
    return cssText;
  };

  try {
    await ensureLib();
    const html2pdf = (window as any).html2pdf;
    
    const sanitizedEl = sanitizeForExport(el);
    const sanitizedCss = getSanitizedStyles();

    const opt = {
      margin:       [10, 10, 10, 10],
      filename,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { 
        scale: 2, 
        useCORS: true, 
        onclone: (clonedDoc: Document) => {
            // 1. Remove ALL <style> tags (ours will replace them)
            const styles = clonedDoc.querySelectorAll('style');
            styles.forEach(s => s.remove());

            // 2. Remove ALL <link rel="stylesheet"> except Google Fonts (PrimeIcons usually fine, but let's be careful)
            // Actually, if we read PrimeIcons via CSSOM, we have it in sanitizedCss!
            // But fonts (woff files) need the @font-face rules.
            // CSSOM `cssRules` includes @font-face rules. 
            // So sanitizedCss SHOULD contain the @font-face definitions from PrimeIcons too (if loaded).
            // So we can arguably remove ALL local stylesheets.
            // External fonts (Google Fonts) might be CORS-locked for CSSOM access, keep them.
            
            const links = clonedDoc.querySelectorAll('link[rel="stylesheet"]');
            links.forEach(l => {
                const link = l as HTMLLinkElement;
                if (!link.href.includes('fonts.googleapis')) {
                    link.remove();
                }
            });

            // 3. Inject our sanitized CSS
            const styleElement = clonedDoc.createElement('style');
            styleElement.innerHTML = sanitizedCss;
            clonedDoc.head.appendChild(styleElement);
        }
      },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    await html2pdf().from(sanitizedEl).set(opt).save();
  } catch (e) {
    console.error('PDF export failed', e);
  }
}
