import { e as useNavigate, u as useStore, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-BpAoXy_I.js";
function Login() {
  const navigate = useNavigate();
  const login = useStore((s) => s.login);
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    const username = email.split("@")[0];
    login(username);
    navigate({ to: "/" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen flex items-center justify-center overflow-hidden bg-background px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute -top-24 -left-20 w-72 h-72 rounded-full opacity-30 blur-3xl",
        style: { background: "oklch(0.62 0.27 315)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute top-1/2 -right-24 w-64 h-64 rounded-full opacity-25 blur-3xl",
        style: { background: "oklch(0.72 0.23 332)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute -bottom-20 left-1/3 w-56 h-56 rounded-full opacity-20 blur-3xl",
        style: { background: "oklch(0.65 0.25 300)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "login-card",
        className: "relative z-10 w-full max-w-sm rounded-3xl p-8 shadow-elevated border border-border bg-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-5xl font-display font-bold tracking-tight leading-none",
                style: {
                  background: "linear-gradient(135deg, oklch(0.75 0.27 315), oklch(0.72 0.23 332))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text"
                },
                children: "Choco"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground font-body", children: "Connect, share, and vibe 🍫" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "email",
                  className: "text-sm font-medium text-foreground",
                  children: "Email"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "email",
                  type: "email",
                  autoComplete: "email",
                  placeholder: "you@example.com",
                  value: email,
                  onChange: (e) => setEmail(e.target.value),
                  "data-ocid": "login-email",
                  required: true,
                  className: "w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-smooth focus:ring-2 focus:ring-primary focus:border-primary"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "password",
                  className: "text-sm font-medium text-foreground",
                  children: "Password"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "password",
                  type: "password",
                  autoComplete: "current-password",
                  placeholder: "••••••••",
                  value: password,
                  onChange: (e) => setPassword(e.target.value),
                  "data-ocid": "login-password",
                  required: true,
                  className: "w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-smooth focus:ring-2 focus:ring-primary focus:border-primary"
                }
              )
            ] }),
            error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive-foreground bg-destructive/20 rounded-lg px-3 py-2", children: error }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                disabled: isLoading,
                "data-ocid": "login-submit",
                className: "mt-2 w-full rounded-xl py-3.5 text-sm font-semibold text-white transition-smooth hover:opacity-90 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed",
                style: {
                  background: "linear-gradient(135deg, oklch(0.62 0.27 315), oklch(0.72 0.23 332))"
                },
                children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" }),
                  "Signing in…"
                ] }) : "Sign in"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 text-center text-sm text-muted-foreground", children: [
            "New to Choco?",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/register",
                "data-ocid": "login-signup-link",
                className: "font-semibold transition-smooth text-primary hover:text-accent",
                children: "Sign up"
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  Login as default
};
