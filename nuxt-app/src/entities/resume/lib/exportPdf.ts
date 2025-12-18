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

  try {
    await ensureLib();
    const html2pdf = (window as any).html2pdf;
    const opt = {
      margin:       [10, 10, 10, 10],
      filename,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    await html2pdf().from(el).set(opt).save();
  } catch (e) {
    console.error('PDF export failed', e);
  }
}
