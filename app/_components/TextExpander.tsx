'use client';
import { ReactNode, useState } from 'react';

function TextExpander({ children }: { children: ReactNode }) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Sửa lỗi: kiểm tra children là string
  const text = typeof children === 'string' ? children : '';
  const displayText = isExpanded
    ? children
    : text.split(' ').slice(0, 40).join(' ') + (text ? '...' : '');

  return (
    <span>
      {displayText}{' '}
      {text && (
        <button
          className='text-primary-700 border-b border-primary-700 leading-3 pb-1'
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </span>
  );
}

export default TextExpander;
