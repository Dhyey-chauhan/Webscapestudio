const paths = {
  mail: 'M3.5 6.5h17v11h-17zM4 7l8 6 8-6',
  phone: 'M7.500 3.500H5A1.500 1.500 0 0 0 3.500 5 15.500 15.500 0 0 0 19 20.500a1.500 1.500 0 0 0 1.500-1.500v-2.500l-4.500-2-2 2a12 12 0 0 1-6.500-6.500l2-2z',
  instagram: 'M8 3.500h8A4.500 4.500 0 0 1 20.500 8v8a4.500 4.500 0 0 1-4.500 4.500H8A4.500 4.500 0 0 1 3.500 16V8A4.500 4.500 0 0 1 8 3.500zM12 8.300a3.700 3.700 0 1 0 0 7.400 3.700 3.700 0 0 0 0-7.400zM16.800 7.200h.01',
  lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
  Website: 'M3.500 5h17v14h-17zM3.500 9.500h17M6.500 7.250h.01M9 7.250h.01',
  Dashboard: 'M4 4h7v9H4zM13.500 4H20v5h-6.500zM13.500 11.500H20V20h-6.500zM4 15.500h7V20H4z',
  'Website redesign': 'M4 20l1-4.500L16.500 4 20 7.500 8.500 19zM14 6.500l3.500 3.500',
  'Custom software': 'M8.500 7l-5 5 5 5M15.500 7l5 5-5 5M13.500 5l-3 14',
  'Mobile app': 'M7 3h10v18H7zM10.500 18h3',
  'Not sure yet': 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM9.700 9.700a2.400 2.400 0 1 1 3.500 2.100c-.8.400-1.200.9-1.200 1.700M12 16.500h.01',
} as const;

export function ContactIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
