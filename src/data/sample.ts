export type Requirement = { id: string; title: string; detail: string; source: string };
export type Story = { id: string; brd: string[]; as: string; want: string; so: string };
export type FlowStep = { label: string; kind: "start" | "screen" | "decision" | "end" };
export type Flow = { id: string; name: string; stories: string[]; steps: FlowStep[] };
export type Block = { type: "nav" | "title" | "input" | "button" | "card" | "list" | "image" | "table"; label: string; span?: 1 | 2 };
export type Wireframe = { id: string; name: string; flow: string; blocks: Block[] };

export const requirements: Requirement[] = [
  { id: "BR-01", title: "Customer account registration", detail: "Customers must be able to create an account using email and password, with email verification.", source: "BRD_Retail_Portal.pdf §2.1" },
  { id: "BR-02", title: "Secure sign-in", detail: "Registered customers sign in with credentials; lock the account after 5 failed attempts.", source: "BRD_Retail_Portal.pdf §2.2" },
  { id: "BR-03", title: "Product catalogue browsing", detail: "Customers can browse products by category, search by keyword and filter by price.", source: "BRD_Retail_Portal.pdf §3.1" },
  { id: "BR-04", title: "Shopping cart & checkout", detail: "Customers add items to a cart, review totals and pay by card in a single checkout.", source: "BRD_Retail_Portal.pdf §3.4" },
  { id: "BR-05", title: "Order tracking", detail: "Customers can view order history and the live status of each shipment.", source: "BRD_Retail_Portal.pdf §4.2" },
];

export const stories: Story[] = [
  { id: "US-01", brd: ["BR-01"], as: "new customer", want: "to register with my email", so: "I can save my details and orders" },
  { id: "US-02", brd: ["BR-01", "BR-02"], as: "registered customer", want: "to sign in securely", so: "I can access my account" },
  { id: "US-03", brd: ["BR-02"], as: "customer", want: "to reset a forgotten password", so: "I don't lose access to my account" },
  { id: "US-04", brd: ["BR-03"], as: "shopper", want: "to search and filter products", so: "I find what I need quickly" },
  { id: "US-05", brd: ["BR-04"], as: "shopper", want: "to add items to a cart and pay", so: "I can complete my purchase" },
  { id: "US-06", brd: ["BR-05"], as: "customer", want: "to see the status of my orders", so: "I know when they will arrive" },
];

export const flows: Flow[] = [
  { id: "UF-01", name: "Onboarding & Sign-in", stories: ["US-01", "US-02", "US-03"], steps: [
    { label: "Open portal", kind: "start" }, { label: "Sign-in screen", kind: "screen" }, { label: "Has account?", kind: "decision" },
    { label: "Register / Reset password", kind: "screen" }, { label: "Verify email", kind: "screen" }, { label: "Account home", kind: "end" } ] },
  { id: "UF-02", name: "Browse & Purchase", stories: ["US-04", "US-05"], steps: [
    { label: "Home", kind: "start" }, { label: "Search & filter", kind: "screen" }, { label: "Product details", kind: "screen" },
    { label: "In stock?", kind: "decision" }, { label: "Cart & checkout", kind: "screen" }, { label: "Order confirmed", kind: "end" } ] },
  { id: "UF-03", name: "Track Orders", stories: ["US-06"], steps: [
    { label: "Account home", kind: "start" }, { label: "Order history", kind: "screen" }, { label: "Order details", kind: "screen" }, { label: "Shipment status", kind: "end" } ] },
];

export const wireframes: Wireframe[] = [
  { id: "WF-01", name: "Sign-in / Register", flow: "UF-01", blocks: [
    { type: "nav", label: "Logo · Help", span: 2 }, { type: "title", label: "Welcome back", span: 2 },
    { type: "input", label: "Email", span: 2 }, { type: "input", label: "Password", span: 2 },
    { type: "button", label: "Sign in" }, { type: "button", label: "Create account" }, { type: "list", label: "Forgot password?", span: 2 } ] },
  { id: "WF-02", name: "Product Search & Checkout", flow: "UF-02", blocks: [
    { type: "nav", label: "Logo · Search · Cart", span: 2 }, { type: "input", label: "Search products…", span: 2 },
    { type: "list", label: "Filters: Category · Price" }, { type: "image", label: "Product grid" },
    { type: "card", label: "Cart summary · Total" }, { type: "button", label: "Checkout & pay" } ] },
  { id: "WF-03", name: "Order Tracking", flow: "UF-03", blocks: [
    { type: "nav", label: "Logo · My account", span: 2 }, { type: "title", label: "My orders", span: 2 },
    { type: "table", label: "Order # · Date · Status", span: 2 }, { type: "card", label: "Shipment timeline" }, { type: "button", label: "Contact support" } ] },
];
