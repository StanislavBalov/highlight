import React from "react";

export const New = <P extends object>(Component: React.FC<P>) => {
  return (props: P) => (
    <div className="wrap-item wrap-item-new">
      <span className="label">New!</span>
      <Component {...props} />
    </div>
  );
};
