const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://karanjot.co.in";
const authorName = process.env.REGISTRY_AUTHOR_NAME || "Karanjot Singh";
const authorEmail = process.env.REGISTRY_AUTHOR_EMAIL || "karanjot@genzcareer.in";

export const registryConfig = {
    namespace: process.env.REGISTRY_NAMESPACE || "@karanjot",
    namespaceUrl:
        process.env.REGISTRY_NAMESPACE_URL || `${baseUrl}/r/{name}.json`,
    name: "karanjot",
    packageName: "@karanjot/ui-components",
    homepage: `${baseUrl}/components`,
    author: `${authorName} <${authorEmail}>`,
} as const;
