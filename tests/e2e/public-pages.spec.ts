import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  { path: "/", heading: /Menos dúvida/ },
  { path: "/entrar", heading: "Que bom te ver!" },
  { path: "/cadastrar", heading: "Bora cozinhar?" },
  { path: "/recuperar-senha", heading: "Esqueceu a senha?" },
  { path: "/termos", heading: "Termos de uso" },
  { path: "/privacidade", heading: "Política de privacidade" },
];

for (const { path, heading } of PAGES) {
  test(`${path} carrega e passa no axe (WCAG AA)`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
}

test.describe("tema escuro", () => {
  test.use({ colorScheme: "dark" });
  for (const path of ["/", "/entrar", "/cadastrar"]) {
    test(`${path} passa no axe no tema escuro`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(["wcag2aa", "wcag21aa"]).analyze();
      expect(results.violations).toEqual([]);
    });
  }
});

test("cadastro valida antes de enviar", async ({ page }) => {
  await page.goto("/cadastrar");
  await page.getByRole("button", { name: "Criar minha conta" }).click();
  await expect(page.getByText("Como podemos te chamar?")).toBeVisible();
  await page.getByLabel("Senha", { exact: true }).fill("1234567890");
  await page.getByRole("button", { name: "Criar minha conta" }).click();
  await expect(page.getByText(/muito comum/)).toBeVisible();
});

test("área logada redireciona para entrar", async ({ page }) => {
  await page.goto("/hoje");
  await expect(page).toHaveURL(/\/entrar\?next=%2Fhoje/);
});

test("curadoria exige login", async ({ page }) => {
  await page.goto("/admin/receitas");
  await expect(page).toHaveURL(/\/entrar\?next=%2Fadmin%2Freceitas/);
});

test("despensa exige login", async ({ page }) => {
  await page.goto("/despensa");
  await expect(page).toHaveURL(/\/entrar\?next=%2Fdespensa/);
});

test("sem internet: abre a tela offline em vez do erro do navegador", async ({ page, context }) => {
  await page.goto("/offline");
  await page.evaluate(async () => {
    await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;
  });
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  await context.setOffline(true);
  await page.goto("/termos");
  await expect(page.getByRole("heading", { name: "Sem internet por aqui" })).toBeVisible();
  await expect(page.getByText("Nenhuma receita guardada neste aparelho ainda.")).toBeVisible();
});

test("registrar receita cozinhada exige login e JSON", async ({ request }) => {
  expect((await request.post("/api/cook", { data: {} })).status()).toBe(401);
  expect((await request.post("/api/cook", { form: { a: "1" } })).status()).toBe(415);
});

test("sessão vencida cai no login, sem loop de redirecionamento", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "better-auth.session_token", value: "vencida", url: baseURL! }]);
  await page.goto("/entrar?sessao=expirada");
  await expect(page.getByText("Sua sessão terminou.")).toBeVisible();
});

test("favoritos e decidir exigem login", async ({ page }) => {
  await page.goto("/favoritos");
  await expect(page).toHaveURL(/\/entrar\?next=%2Ffavoritos/);
  await page.goto("/decidir");
  await expect(page).toHaveURL(/\/entrar\?next=%2Fdecidir/);
});

test("dá para experimentar sem conta pela página inicial e pelo login", async ({ page }) => {
  for (const path of ["/", "/entrar"]) {
    await page.goto(path);
    await expect(page.getByRole("button", { name: "Experimentar sem conta" })).toBeEnabled();
  }
});

test("entrar como visitante recusa pedido de outro site", async ({ request }) => {
  const res = await request.post("/api/auth/sign-in/guest", {
    headers: { "sec-fetch-site": "cross-site", "sec-fetch-mode": "navigate", "sec-fetch-dest": "document" },
  });
  expect(res.ok()).toBe(false);
});

test("visitante vê o menu público com Receitas", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Principal" });
  await expect(nav.getByRole("link", { name: "Receitas" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Criar conta" })).toBeVisible();
});

test("cabeçalhos de segurança presentes", async ({ request }) => {
  const res = await request.get("/entrar");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("plano, compras e metas exigem login", async ({ page }) => {
  for (const path of ["plano", "compras", "metas"]) {
    await page.goto(`/${path}`);
    await expect(page).toHaveURL(new RegExp(`/entrar\\?next=%2F${path}`));
  }
});

test("marcar compras exige login e JSON", async ({ request }) => {
  expect((await request.post("/api/shopping/check", { data: {} })).status()).toBe(401);
  expect((await request.post("/api/shopping/check", { form: { a: "1" } })).status()).toBe(415);
});

for (const path of ["/entrar", "/cadastrar"]) {
  test(`${path}: antes do JavaScript carregar, a senha não vai para a URL`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(path);
    const form = page.locator("form").first();
    await expect(form).toHaveAttribute("method", "post");
    await expect(form.locator("button[type=submit]")).toBeDisabled();
    await context.close();
  });
}

test("o tema escolhido vale depois de recarregar", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" }); // o botão só responde com o JavaScript no ar
  const html = page.locator("html");
  await page.getByRole("button", { name: "Alternar tema claro e escuro" }).click();
  await expect(html).toHaveClass(/\bdark\b/);
  await page.reload({ waitUntil: "networkidle" });
  await expect(html).toHaveClass(/\bdark\b/);
  await page.getByRole("button", { name: "Alternar tema claro e escuro" }).click();
  await expect(html).toHaveClass(/\blight\b/);
});

test("com sessão, as páginas públicas mantêm o menu do app", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "better-auth.session_token", value: "qualquer", url: baseURL! }]);
  await page.goto("/termos");
  const nav = page.getByRole("navigation", { name: "Principal" });
  await expect(nav.getByRole("link", { name: "Hoje" })).toHaveAttribute("href", "/hoje");
  await expect(nav.getByRole("link", { name: "Criar conta" })).toHaveCount(0);
});

test("página inexistente mostra o aviso com saída", async ({ page }) => {
  const res = await page.goto("/nao-existe");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Essa panela está vazia" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver receitas" })).toBeVisible();
});

test("no celular, nenhuma página pública rola para o lado", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ["/", "/entrar", "/cadastrar", "/termos"]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), path).toBe(0);
  }
});

test("rodapé: compartilhar o app mostra WhatsApp e copiar link no PC", async ({ page, isMobile }) => {
  test.skip(isMobile, "no celular abre o menu do aparelho");
  await page.goto("/termos", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Compartilhar o app" }).click();
  const sheet = page.getByRole("dialog", { name: "Compartilhar o app" });
  await expect(sheet.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /^https:\/\/wa\.me\/\?text=/);
  await expect(sheet.getByRole("button", { name: "Copiar link" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
});

test("celular: convite para instalar aparece uma vez e respeita o “Agora não”", async ({ page, isMobile }) => {
  test.skip(!isMobile, "o convite é só do celular");
  await page.goto("/termos", { waitUntil: "networkidle" });
  // O navegador de teste não oferece instalação: simula o aviso do Chrome.
  const offer = () => page.evaluate(() => window.dispatchEvent(new Event("beforeinstallprompt", { cancelable: true })));
  await offer();
  const invite = page.getByRole("region", { name: "Instalar o app" });
  await expect(invite).toBeVisible({ timeout: 10_000 });
  await invite.getByRole("button", { name: "Agora não" }).click();
  await expect(invite).toBeHidden();
  await page.reload({ waitUntil: "networkidle" });
  await offer();
  await page.waitForTimeout(6500);
  await expect(invite).toBeHidden();
});

test("páginas públicas não baixam o código do login antes da hora", async ({ page }) => {
  const early: string[] = [];
  page.on("request", (r) => {
    if (/^\/(entrar|cadastrar)$/.test(new URL(r.url()).pathname)) early.push(r.url());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  expect(early).toEqual([]);
});
