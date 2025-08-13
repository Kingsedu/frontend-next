import React from "react";

const MealsLayout: React.FC = ({ children }: any) => {
  return (
    <div>
      <div>
        <h1>This is the layout</h1>
        {children}
      </div>
    </div>
  );
};

export default MealsLayout;
