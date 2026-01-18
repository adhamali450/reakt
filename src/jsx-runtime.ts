import { type VDOMNode } from "./types";

export function jsx(
  type: string,
  props: Record<string, any>,
  key?: string | number,
): VDOMNode {
  const { children, ...restProps } = props;

  // Ensure children is always an array for your VDOMNode interface
  const childrenArray = Array.isArray(children)
    ? children
    : children
      ? [children]
      : [];

  // Map over children to handle raw strings/numbers
  const normalizedChildren = childrenArray.map((child) => {
    if (typeof child === "string" || typeof child === "number") {
      return createTextNode(child);
    }
    return child;
  });

  return {
    type,
    props: restProps,
    children: normalizedChildren,
    key,
  };
}

// React handles text as special nodes to keep the tree consistent
function createTextNode(text: string | number): VDOMNode {
  return {
    type: "TEXT_ELEMENT",
    props: { nodeValue: text },
    children: [],
  };
}

// Production JSX transforms use jsxs for static children
// Dev JSX transforms use jsxDEV for dynamic children
export { jsx as jsxs, jsx as jsxDEV }; 
