interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 20, className = "" }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="32" height="32" rx="9" fill="#111318" />
      <path
        d="M9.5 10.5H15.5C18.8137 10.5 21.5 13.1863 21.5 16.5C21.5 19.8137 18.8137 22.5 15.5 22.5H9.5V10.5Z"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="10.5" r="2.2" fill="#0F766E" />
    </svg>
  );
}
