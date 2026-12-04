import type { ReactElement } from "react";
import type { ProjectDetail, ProjectLink } from "../types";

// Small icons for the link buttons under a featured project's image
const linkIcons: Record<NonNullable<ProjectLink["icon"]>, ReactElement> = {
  apple: (
    <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282" />
    </svg>
  ),
  googleplay: (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" strokeLinejoin="round">
      <path d="M3.5 2.5 13.5 12 3.5 21.5Z" fill="#00D7FE" stroke="#00D7FE" strokeWidth="0.5" />
      <path d="M3.5 2.5 16.8 9.6 13.5 12Z" fill="#00F076" stroke="#00F076" strokeWidth="0.5" />
      <path d="M3.5 21.5 13.5 12 16.8 14.4Z" fill="#FF3A44" stroke="#FF3A44" strokeWidth="0.5" />
      <path d="M16.8 9.6 21 12 16.8 14.4 13.5 12Z" fill="#FFD400" stroke="#FFD400" strokeWidth="0.5" />
    </svg>
  ),
  web: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  ),
};

interface FeaturedProjectProps extends ProjectDetail {
  large?: boolean;
}

function FeaturedProject({ title, image, description, techstack, previewLink, githubLink, highlights, links, large = false }: FeaturedProjectProps) {
  return (
    // <article className="rounded-xl mt-10 overflow-hidden shadow-2xl shadow-slate-400 dark:shadow-slate-900 flex flex-col w-full md:w-2/3 lg:w-1/2 mx-auto">
    <article
      className="rounded-xl overflow-hidden shadow-xl flex flex-col lg:flex-row lg:items-center bg-dark-card"
    >
      <div className="p-6 pb-0 lg:pb-6 lg:pr-0 lg:w-[496px] lg:flex-shrink-0">
        <img
          src={image}
          alt=""
          loading="lazy"
          className="w-full max-h-[400px] object-cover rounded-lg"
        />
        {links && links.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-4">
            {links.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                className="inline-flex items-center gap-2 rounded-full border border-light-content/40 px-4 py-1.5 text-sm text-white font-light hover:bg-white/10 transition-colors"
              >
                {icon && linkIcons[icon]}
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
      <div className={`flex flex-col flex-1 ${large ? "p-6 md:p-10" : "p-6 md:p-8"}`}>
        {large && (
          <span className="text-xs uppercase tracking-widest text-content font-medium">Featured Project</span>
        )}
        <h1 className={`text-light-heading font-bold ${large ? "text-3xl md:text-4xl pt-2" : "text-2xl"}`}>{title}</h1>
        <p className={`text-content font-light text-lg ${large ? "pt-4" : "pt-6 flex-grow"}`}>{description}</p>
        {highlights && highlights.length > 0 && (
          <ul className="list-disc pl-5 pt-4 space-y-2 text-content font-light flex-grow">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <div className="mt-auto">
          <h3 className="text-light-heading font-medium pt-6 text-lg">
            Tech Stack : <span className="font-light text-base">{techstack}</span>
          </h3>
          <div className="flex justify-between items-center mt-6">
            <div className="flex items-center">
              {/* Uncomment to enable Live Preview */}
              {/* <a href={previewLink} target="_blank" rel="noreferrer noopener" className="underline pl-2 font-light text-white text-lg">
                Live Preview
              </a> */}
            </div>
            <div className="flex items-center">
              <svg
                className="fill-light-heading fill-dark-heading inline-block min-w-fit"
                width="24"
                height="24"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10 0C4.475 0 0 4.475 0 10C0 14.425 2.8625 18.1625 6.8375 19.4875C7.3375 19.575 7.525 19.275 7.525 19.0125C7.525 18.775 7.5125 17.9875 7.5125 17.15C5 17.6125 4.35 16.5375 4.15 15.975C4.0375 15.6875 3.55 14.8 3.125 14.5625C2.775 14.375 2.275 13.9125 3.1125 13.9C3.9 13.8875 4.4625 14.625 4.65 14.925C5.55 16.4375 6.9875 16.0125 7.5625 15.75C7.65 15.1 7.9125 14.6625 8.2 14.4125C5.975 14.1625 3.65 13.3 3.65 9.475C3.65 8.3875 4.0375 7.4875 4.675 6.7875C4.575 6.5375 4.225 5.5125 4.775 4.1375C4.775 4.1375 5.6125 3.875 7.525 5.1625C8.325 4.9375 9.175 4.825 10.025 4.825C10.875 4.825 11.725 4.9375 12.525 5.1625C14.4375 3.8625 15.275 4.1375 15.275 4.1375C15.825 5.5125 15.475 6.5375 15.375 6.7875C16.0125 7.4875 16.4 8.375 16.4 9.475C16.4 13.3125 14.0625 14.1625 11.8375 14.4125C12.2 14.725 12.5125 15.325 12.5125 16.2625C12.5125 17.6 12.5 18.675 12.5 19.0125C12.5 19.275 12.6875 19.5875 13.1875 19.4875C15.1726 18.8173 16.8976 17.5414 18.1197 15.8395C19.3418 14.1375 19.9994 12.0952 20 10C20 4.475 15.525 0 10 0Z"
                />
              </svg>
              <a href={githubLink} target="_blank" rel="noreferrer noopener" className="underline pl-2 font-light text-white text-lg">
                View Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default FeaturedProject;
