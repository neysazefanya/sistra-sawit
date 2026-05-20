import React from 'react';

const PageHeader = ({ title, subtitle, breadcrumb }) => {
  return (
    <div className="page-header">
      {breadcrumb && (
        <div className="breadcrumb">
          <a href="#">Home</a>
          <span>/</span>
          <span>{breadcrumb}</span>
        </div>
      )}
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
};

export default PageHeader;