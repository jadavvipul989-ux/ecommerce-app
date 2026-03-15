import React from 'react';

export const Loader = ({ size = 'md' }) => {
  const sizes = { sm: 'w-6 h-6', md: 'w-12 h-12', lg: 'w-16 h-16' };
  return (
    <div className="flex justify-center items-center py-8">
      <div className={`${sizes[size]} border-4 border-[#f5ddb0] border-t-[#9b6670] rounded-full animate-spin`} />
    </div>
  );
};

export const Message = ({ type = 'info', children }) => {
  const styles = {
    info:    'bg-[#fdf6ee] border-[#f5ddb0] text-[#5c4f57]',
    error:   'bg-red-50 border-red-200 text-red-700',
    success: 'bg-[#f5ddb0]/40 border-[#e09080] text-[#5c4f57]',
    warning: 'bg-[#f5ddb0]/60 border-[#e09080] text-[#5c4f57]',
  };
  return (
    <div className={`border rounded-2xl p-4 my-3 text-sm font-medium ${styles[type]}`}>
      {children}
    </div>
  );
};

export const Rating = ({ value, numReviews, color = 'text-[#e09080]' }) => {
  const stars = [1, 2, 3, 4, 5].map((star) => (
    <span key={star} className={color}>
      {value >= star ? '★' : value >= star - 0.5 ? '⯨' : '☆'}
    </span>
  ));
  return (
    <div className="flex items-center gap-1">
      <div className="flex text-base">{stars}</div>
      {numReviews !== undefined && (
        <span className="text-xs text-[#9b8891] ml-1">({numReviews})</span>
      )}
    </div>
  );
};

export const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
  const steps = [
    { label: 'Sign In',  done: step1 },
    { label: 'Shipping', done: step2 },
    { label: 'Payment',  done: step3 },
    { label: 'Order',    done: step4 },
  ];
  return (
    <div className="flex items-center justify-center mb-10">
      {steps.map((step, idx) => (
        <React.Fragment key={step.label}>
          <div className={`flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full transition-all ${
            step.done
              ? 'text-white shadow-md'
              : 'bg-[#fdf6ee] text-[#9b8891] border border-[#f5ddb0]'
          }`}
            style={step.done ? { background: 'linear-gradient(135deg, #9b6670, #e09080)' } : {}}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${step.done ? 'bg-white/30' : 'bg-[#f5ddb0]'}`}>{idx + 1}</span>
            {step.label}
          </div>
          {idx < steps.length - 1 && (
            <div className={`h-0.5 w-6 mx-1 ${steps[idx + 1].done ? 'bg-[#e09080]' : 'bg-[#f5ddb0]'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export const Paginate = ({ pages, page, keyword = '', onPageChange }) => {
  if (pages <= 1) return null;
  return (
    <div className="flex justify-center gap-2 mt-10">
      {[...Array(pages).keys()].map((x) => (
        <button
          key={x + 1}
          onClick={() => onPageChange(x + 1)}
          className={`w-10 h-10 rounded-full font-semibold transition-all text-sm ${
            x + 1 === page
              ? 'text-white shadow-md'
              : 'bg-white text-[#9b8891] border border-[#f5ddb0] hover:border-[#e09080]'
          }`}
          style={x + 1 === page ? { background: 'linear-gradient(135deg, #9b6670, #e09080)' } : {}}
        >
          {x + 1}
        </button>
      ))}
    </div>
  );
};
