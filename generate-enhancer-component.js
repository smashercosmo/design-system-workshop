#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import postcss from "postcss";
import postcssSafeParser from "postcss-safe-parser";

/**
 * kebab-case → camelCase
 */
function kebabToCamel(str) {
  return str.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

/**
 * kebab-case → PascalCase
 */
function kebabToPascal(str) {
  return str
    .split("-")
    .map(s => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
}

/**
 * Extract external CSS vars
 */
function extractExternalVars(cssContent) {
  const root = postcss.parse(cssContent, { parser: postcssSafeParser });
  const vars = [];

  root.walkDecls(decl => {
    if (decl.prop.startsWith("--") && decl.prop.endsWith("-external")) {
      vars.push(decl.prop);
    }
  });

  return [...new Set(vars)];
}

/**
 * Infer CSS prefix
 * --button-border-radius-external → button
 */
function inferPrefix(vars) {
  const match = vars[0].match(/^--([a-z0-9-]+?)-/);
  if (!match) {
    throw new Error("Unable to infer CSS variable prefix");
  }
  return match[1];
}

/**
 * Generate TSX source
 */
function generateComponent(cssVars) {
  const cssPrefix = inferPrefix(cssVars);
  const componentName = `${kebabToPascal(cssPrefix)}Enhancer`;

  const entries = cssVars.map(v => {
    const propPart = v
      .replace(`--${cssPrefix}-`, "")
      .replace(/-external$/, "");

    return {
      propName: kebabToCamel(propPart),
      cssVar: v // keep -external
    };
  });

  const propsType = entries
    .map(e => `  ${e.propName}?: string;`)
    .join("\n");

  const destructured = entries.map(e => e.propName).join(", ");

  const cssAssignments = entries
    .map(e => `           ${e.cssVar}: \${${e.propName}};`)
    .join("\n");

  return {
    componentName,
    source: `
import { type ReactNode } from "react";

type Props = {
${propsType}
  children: ReactNode;
};

export function ${componentName}(props: Props) {
  const { children, ${destructured} } = props;

  return (
    <div>
      {children}
      <style>
        {\`@scope {
           display: contents;
${cssAssignments}
         }\`}
      </style>
    </div>
  );
}
`.trim()
  };
}

/**
 * CLI
 */
function main() {
  const cssFilePath = process.argv[2];

  if (!cssFilePath) {
    console.error("Usage: node generate-enhancer.js <path-to-css>");
    process.exit(1);
  }

  const css = fs.readFileSync(cssFilePath, "utf8");
  const vars = extractExternalVars(css);

  if (!vars.length) {
    console.error("No external CSS variables found.");
    process.exit(1);
  }

  const { componentName, source } = generateComponent(vars);

  const outputDir = path.dirname(cssFilePath);
  const outputFile = path.join(outputDir, `${componentName}.tsx`);

  fs.writeFileSync(outputFile, source, "utf8");

  console.log(`✔ Generated ${outputFile}`);
}

main();