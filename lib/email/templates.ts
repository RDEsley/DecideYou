const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Layout de e-mail simples, com as cores da marca e sem imagens externas. */
export function emailLayout({
  heading,
  body,
  cta,
}: {
  heading: string;
  body: string;
  cta: { label: string; url: string };
}): string {
  return `<!doctype html>
<html lang="pt-BR"><body style="margin:0;background:#F6EDE1;font-family:Nunito,Arial,sans-serif;color:#3D3029">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" style="max-width:480px;background:#FFFAF3;border:2px solid #8C7767;border-radius:16px;box-shadow:4px 4px 0 #DFCDB9">
<tr><td style="padding:28px">
<p style="margin:0 0 16px;font-size:22px;font-weight:800">Decide<span style="color:#A8402A">You</span></p>
<h1 style="margin:0 0 12px;font-size:20px">${escape(heading)}</h1>
<p style="margin:0 0 24px;font-size:16px;line-height:1.5">${escape(body)}</p>
<a href="${escape(cta.url)}" style="display:inline-block;background:#F5A188;color:#3D2118;text-decoration:none;font-weight:800;padding:12px 22px;border:2px solid #8C7767;border-radius:999px">${escape(cta.label)}</a>
<p style="margin:24px 0 0;font-size:13px;color:#675A50">Se não foi você, é só ignorar este e-mail.</p>
</td></tr></table>
<p style="font-size:12px;color:#675A50;margin-top:16px">DecideYou — Menos dúvida, mais panela.</p>
</td></tr></table></body></html>`;
}
