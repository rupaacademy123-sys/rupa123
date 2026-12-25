import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { courseDetailHref, type Course } from '@/lib/courses'

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-30px_rgba(16,35,63,0.45)]">
      {course.image && (
        <div className="relative aspect-[4/3] overflow-hidden bg-navy-deep">
          <Image
            src={course.image}
            alt={course.imageAlt ?? ''}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow text-gold-ink">{course.badge}</p>
        <h3 className="mt-3 font-serif text-2xl leading-snug text-balance text-primary">
          <Link href={courseDetailHref(course)} className="transition-colors hover:text-gold-ink">
            {course.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{course.summary}</p>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-5">
          <Link
            href={`/enquire/${course.slug}`}
            className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-primary underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-gold-ink"
          >
            Enquire
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <Link
            href={courseDetailHref(course)}
            className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-primary"
          >
            Course details
          </Link>
        </div>
      </div>
    </article>
  )
}
