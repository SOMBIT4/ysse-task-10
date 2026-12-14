import Badge from "./Badge";
import Button from "./Button";

function ProgramCard({ program }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover">
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-100">
        <img
          src={program.image}
          alt={program.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-800 shadow-card backdrop-blur">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true">
            <circle cx="10" cy="10" r="7" />
            <path d="M10 6v4l2.5 2" strokeLinecap="round" />
          </svg>
          {program.duration}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <Badge className="mb-3 self-start">{program.category}</Badge>
        <h3 className="mb-2 text-lg font-bold leading-snug text-brand-900">{program.title}</h3>
        <p className="mb-6 text-sm leading-relaxed text-muted">{program.description}</p>
        <Button
          to={`/programs/${program.id}`}
          variant="outline"
          size="sm"
          className="mt-auto sm:self-start"
          aria-label={`View details for ${program.title}`}
        >
          View Details <span aria-hidden="true">&rarr;</span>
        </Button>
      </div>
    </article>
  );
}

export default ProgramCard;
