const paths = {
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  github: 'M9 19c-4.5 1.4-4.5-2-6-2.5 M15 22v-3.8c0-1 .1-1.5-.5-2.1 3.3-.4 6.8-1.6 6.8-7.2 0-1.6-.6-2.9-1.5-3.9.2-.5.6-1.9-.2-3.5 0 0-1.2-.4-4 1.5a14 14 0 0 0-7.2 0C5.6 1.1 4.4 1.5 4.4 1.5 3.6 3.1 4 4.5 4.2 5A5.6 5.6 0 0 0 2.7 9c0 5.5 3.5 6.7 6.8 7.1-.5.5-.6 1.2-.6 2.1V22',
  linkedin: 'M3 3h18v18H3z M7.2 10v7.5 M7.2 6.8v.5 M11 17.5V10m0 3c0-3.8 6-4 6 0v4.5',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  sun: 'M12 8a4 4 0 1 0 .01 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  moon: 'M20.5 13A8.8 8.8 0 0 1 11 3.5 8.8 8.8 0 1 0 20.5 13Z',
  document: 'M6 2h8l4 4v16H6z M14 2v5h4 M9 12h6m-6 4h6',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}
