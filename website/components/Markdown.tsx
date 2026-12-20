import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { HighlightedCode } from "./HighlightedCode";

// Raw HTML in README files is dropped rather than rendered, so remote content cannot inject markup.
export function Markdown({ source, repo, branch, basePath = "" }: { source: string; repo?: string; branch?: string; basePath?: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        urlTransform={(url, key) => {
          if (/^(https?:|mailto:|#)/i.test(url)) return url;
          if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return "";
          if (!repo) return url;
          // Relative links in a README point inside the source repository.
          const path = [basePath, url.replace(/^\.?\//, "")].filter(Boolean).join("/");
          return key === "src"
            ? `https://raw.githubusercontent.com/${repo}/${branch ?? "main"}/${path}`
            : `https://github.com/${repo}/blob/${branch ?? "main"}/${path}`;
        }}
        components={{
          pre: ({ node, children }) => {
            const code = node?.children.find((child) => child.type === "element" && child.tagName === "code");
            if (!code || code.type !== "element") return <pre>{children}</pre>;
            const source = code.children.filter((child) => child.type === "text").map((child) => child.value).join("");
            const classes = Array.isArray(code.properties.className) ? code.properties.className : [];
            const language = classes.find((name) => typeof name === "string" && name.startsWith("language-"));
            const name = typeof language === "string" ? language.slice("language-".length) : "text";
            return <HighlightedCode source={source} language={name} label={name === "text" ? "Text" : name} />;
          },
          a: ({ href, children }) => {
            const external = href && /^https?:/i.test(href);
            return (
              <a href={href} {...(external ? { rel: "noopener noreferrer" } : {})}>
                {children}
              </a>
            );
          },
          img: ({ src, alt }) =>
            typeof src === "string" && /^https:/i.test(src) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src} alt={alt ?? ""} loading="lazy" />
            ) : null,
        }}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
