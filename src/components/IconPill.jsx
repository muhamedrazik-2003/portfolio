function IconPill({ link, label, Icon }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit my GitHub profile"
      className="relative group inline-flex cursor-pointer"
    >
      <Icon className="fa-brands fa-github relative z-10 transition-all duration-200 group-hover:scale-110 group-hover:text-primary size-5" />

      <span
        aria-hidden="true"
        className="
          absolute -z-0
          -top-[10px] -left-3
          overflow-hidden whitespace-nowrap
          scale-x-0 opacity-0
          rounded-full bg-muted/50
          pr-5
          py-2 pl-11
          transition-[width,opacity,padding]
          duration-300 ease-out
          group-hover:scale-x-100
          group-hover:opacity-100
        "
      >
        {label}
      </span>
    </a>
  );
}

export default IconPill;
