/**
 * Default implementation of Custom React.
 * Users can edit this in the playground.
 */
export const defaultLibCode = `
export function createElement(type, props, ...children) {
  return {
    type,
    props: {
      ...props,
      // Handle children: if it's a single child, it's an element; if multiple, an array.
      // Also ensure text nodes are handled.
      children: children.map(child =>
        typeof child === "object"
          ? child
          : createTextElement(child)
      ),
    },
  };
}

function createTextElement(text) {
  return {
    type: "TEXT_ELEMENT",
    props: {
      nodeValue: text,
      children: [],
    },
  };
}
`;
