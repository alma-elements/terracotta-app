import QRCode from "qrcode";
const url = process.argv[2] || process.env.NEXT_PUBLIC_APP_URL || "https://app.terracottavenao.com";
await QRCode.toFile("docs/qr-app.png", url, { width: 800, margin: 2, color: { dark: "#6e3828", light: "#ede6e0" } });
console.log("QR written to docs/qr-app.png →", url);
