import React from 'react';

export default function Search({ app, funStore, storeid }) {
  const { id, name } = app;

  const isActive = id === storeid;

  return (
    <li
      className={`p-4 px-6 rounded-xl cursor-pointer transition-all duration-300 font-medium text-lg flex items-center gap-3 group 
      ${isActive ? 'underline decoration-2 underline-offset-4 text-blue-900' : ''}`}
      onClick={() => funStore(id)}
    >
      <span className="group-hover:translate-x-2 transition-transform duration-300">
        {name}
      </span>
    </li>
  );
}