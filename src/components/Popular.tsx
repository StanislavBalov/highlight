import React from "react";

export const Popular = <P extends object>(Component: React.FC<P>) => {
  return (props: P) => (
    <div className="wrap-item wrap-item-popular">
      <span className="label">Popular!</span>
      <Component {...props} />
    </div>
  );
};
