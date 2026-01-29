export const referenceReactCode = `/**
 * Simplified version of relevant React Source Code
 * showing how createElement actually works under the hood.
 */

const REP_LOG = "color: #fff; background: #8855ff; padding: 2px 5px; border-radius: 2px;";

export function createElement(type, config, children) {
  const props = {};
  let key = null;
  let ref = null;
  let self = null;
  let source = null;

  // 1. Extract Reserved Props (key, ref)
  if (config != null) {
    if (config.ref !== undefined) {
      ref = config.ref;
    }
    if (config.key !== undefined) {
      key = "" + config.key;
    }
    
    self = config.__self === undefined ? null : config.__self;
    source = config.__source === undefined ? null : config.__source;

    // Remaining properties are added to a new props object
    for (let propName in config) {
      if (
        Object.hasOwnProperty.call(config, propName) &&
        !RESERVED_PROPS.hasOwnProperty(propName)
      ) {
        props[propName] = config[propName];
      }
    }
  }

  // 2. Handle Children
  // React supports multiple arguments for children
  const childrenLength = arguments.length - 2;
  if (childrenLength === 1) {
    props.children = children;
  } else if (childrenLength > 1) {
    const childArray = Array(childrenLength);
    for (let i = 0; i < childrenLength; i++) {
      childArray[i] = arguments[i + 2];
    }
    props.children = childArray;
  }

  // 3. Keep Default Props (omitted here for brevity)

  // 4. Return ReactElement Object
  return ReactElement(
    type,
    key,
    ref,
    self,
    source,
    ReactCurrentOwner.current,
    props
  );
}

const RESERVED_PROPS = {
  key: true,
  ref: true,
  __self: true,
  __source: true,
};

function ReactElement(type, key, ref, self, source, owner, props) {
  // This is the object you see in the "Real React Output" pane!
  const element = {
    // This tag allows us to uniquely identify this as a React Element
    $$typeof: Symbol.for('react.element'),

    // Built-in properties that belong on the element
    type: type,
    key: key,
    ref: ref,
    props: props,

    // Record the component responsible for creating this element.
    _owner: owner,
  };

  return element;
}

// Mock internal object
const ReactCurrentOwner = {
  current: null
};
`;
