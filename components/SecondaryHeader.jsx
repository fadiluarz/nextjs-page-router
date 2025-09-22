import React from 'react';
import { menuItems } from '@/demoDatas/categoryList';

const MenuItem = ({ item }) => {
  const hasChildren = item.children && item.children.length > 0;

  return (
    <li className="relative group">
      <a
        href={item.url || '#'}
        className="block text-bg-[#004745] rounded font-medium whitespace-nowrap" style={{ padding: '10px' }}
      >
        {item.title}
      </a>

      {hasChildren && (
        <ul className="absolute top-full left-0 mt-1 bg-white border shadow-md hidden group-hover:block min-w-max z-50">
          {item.children.map((child, idx) => (
            <MenuItem key={idx} item={child} />
          ))}
        </ul>
      )}
    </li>
  );
};

const Menu = () => {
  return (
    <nav className="p-4">
      <ul className="flex flex-row">
        {menuItems.map((item, index) => (
          <MenuItem key={index} item={item} />
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
