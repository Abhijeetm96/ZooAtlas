import React from 'react';

/**
 * Parses lightweight markdown-like inline formatting:
 * - **bold** for key exam terms
 * - *italic* for scientific/Latin names
 */
export function FormattedText({ text, className = '' }) {
  if (!text) return null;

  const parts = String(text).split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong
              key={idx}
              className="font-semibold text-[#123E33] dark:text-[#D8EDB9]"
            >
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em
              key={idx}
              className="italic font-serif-academic text-[#2B6E4F] dark:text-[#7CCFA4] font-medium"
            >
              {part.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}

export default FormattedText;
