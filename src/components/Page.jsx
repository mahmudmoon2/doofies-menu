import React from 'react';
import MenuItem from './MenuItem';

const Page = React.forwardRef((props, ref) => {
  const isLeft = props.isLeftPage;
  
  return (
    <div 
      className="bg-[#fdfbf7] h-full overflow-y-auto relative" 
      ref={ref}
    >
      {/* Book Binding Shadow */}
      <div className={`absolute top-0 bottom-0 w-8 pointer-events-none z-10 ${isLeft ? 'right-0 bg-gradient-to-l' : 'left-0 bg-gradient-to-r'} from-black/10 to-transparent`}></div>
      
      <div className={`p-6 sm:p-8 ${isLeft ? 'pr-10' : 'pl-10'}`}>
        <div className="flex items-center mb-6 border-b-2 border-red-800/20 pb-4">
          <h2 className="text-3xl font-bold font-serif text-red-800 tracking-wide uppercase">
            {props.category.category}
          </h2>
        </div>
        
        <div className="space-y-6 pb-12">
          {props.category.items.map(item => (
            <MenuItem key={item.id} item={item} />
          ))}
        </div>
      </div>
      
      {/* Page Number */}
      <div className={`absolute bottom-4 ${isLeft ? 'left-6' : 'right-6'} text-sm text-gray-400 font-serif font-bold`}>
        - {props.number} -
      </div>
    </div>
  );
});

export default Page;
