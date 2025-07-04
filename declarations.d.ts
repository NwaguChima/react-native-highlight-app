declare module '*.svg' {
  import React = require('react');
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  const src: ImageSourcePropType;
  export default src;
}

declare module '*.png' {
  const content: ImageSourcePropType;
  export default content;
}

declare module '*.jpg' {
  const content: ImageSourcePropType;
  export default content;
}

declare module '*.jpeg' {
  const content: ImageSourcePropType;
  export default content;
}

declare module '*.gif' {
  const content: ImageSourcePropType;
  export default content;
}
