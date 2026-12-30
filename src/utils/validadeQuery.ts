export type HostError =
  | "empty"
  | "contains-whitespace"
  | "value-is-email"
  | "invalid-ipv4"
  | "invalid-ipv6"
  | "invalid-url"
  | "missing-tld"
  | "domain-too-long"
  | "invalid-domain-label";

export type HostType =
  | { type: "ipv4" | "ipv6" | "domain"; value: string }
  | { type: "invalid"; reason: HostError };

const SCHEME = /^[a-z][a-z0-9+.-]*:\/\//i;
const LABEL = /^(?!-)[a-z0-9-]{1,63}(?<!-)$/;

const invalid = (reason: HostError): HostType => ({ type: "invalid", reason });

export default function validateQuery(input: string): HostType {
  let raw = input.replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
  if (!raw) return invalid("empty");
  if (/\s/.test(raw)) return invalid("contains-whitespace");

  const hasScheme = SCHEME.test(raw);
  raw = raw.replace(SCHEME, "").replace(/^\/\//, "");

  let authority = raw.split(/[/?#\\]/)[0];
  if (!hasScheme && authority.includes("@")) return invalid("value-is-email");
  authority = authority.slice(authority.lastIndexOf("@") + 1);
  if (!authority) return invalid("empty");

  if (!authority.startsWith("[") && authority.split(":").length > 2) {
    authority = `[${authority}]`;
  }

  let host: string;
  try {
    host = new URL(`http://${authority}`).hostname;
  } catch {
    if (authority.startsWith("[")) return invalid("invalid-ipv6");
    if (/^[\d.]+(:\d*)?$/.test(authority)) return invalid("invalid-ipv4");
    return invalid("invalid-url");
  }

  if (host.startsWith("[")) {
    return { type: "ipv6", value: host.slice(1, -1) };
  }

  host = host.replace(/\.$/, "");

  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(host)) {
    const typed = authority.replace(/:\d*$/, "").replace(/\.$/, "");
    return typed === host ? { type: "ipv4", value: host } : invalid("invalid-ipv4");
  }

  const labels = host.split(".");
  if (host.length > 253) return invalid("domain-too-long");
  if (!labels.every((l) => LABEL.test(l))) return invalid("invalid-domain-label");
  if (labels.length < 2) return invalid("missing-tld");

  return { type: "domain", value: host };
}