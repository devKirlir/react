import React from 'react';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  return (
    <div>
      {/* Заголовок секции */}
      <h2
        className=' text-[#FEFDFF] font-inter text-[14px] font-bold leading-[18px]'
      >
        {title}
      </h2>
      {/* Содержимое секции */}
      <div className='mt-4 gap-4'>{children}</div>
    </div>
  );
};

export default Section;