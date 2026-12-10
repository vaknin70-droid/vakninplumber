import { Clock, ArrowLeft, Calendar } from "lucide-react";
import { getRecentPosts } from "@/data/blog";
import SectionHead from "@/components/brand/SectionHead";

/** Feature + list: one lead article with image, two as compact index entries. */
const BlogSection = () => {
  const posts = getRecentPosts(3);
  const [lead, ...rest] = posts;

  const Meta = ({ p, light = false }: { p: (typeof posts)[number]; light?: boolean }) => (
    <div className={`flex items-center gap-2 text-[13px] ${light ? "text-white/80" : "text-steel"}`}>
      <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${light ? "bg-white/15 text-white" : "bg-paper text-ink"}`}>{p.category}</span>
      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{p.date}</span>
      <span aria-hidden="true">·</span>
      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{p.readTime} דק׳</span>
    </div>
  );

  return (
    <section className="bg-white py-[clamp(4rem,9vw,8rem)]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-5 md:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead index="07" title="טיפים ועצות אינסטלציה" lead={<p>מאמרים שימושיים לשמירה על מערכת האינסטלציה בבית.</p>} />
          <a href="/blog" className="flow-link shrink-0 self-start md:self-auto">
            <span>לכל המאמרים</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {lead && (
            <a href={`/blog/${lead.slug}`} className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[14px] bg-ink no-underline lg:col-span-7">
              {lead.image && (
                <img src={lead.image} alt={lead.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.03]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
              <div className="relative flex flex-col gap-3 p-7 md:p-10">
                <Meta p={lead} light />
                <h3 className="font-heading text-[1.6rem] font-black leading-tight text-white md:text-[2.1rem]">{lead.title}</h3>
                <p className="line-clamp-2 max-w-[60ch] text-[15.5px] leading-[1.65] text-white/80">{lead.excerpt}</p>
                <span className="flow-link mt-1 self-start !text-white">
                  <span>קראו עוד</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </a>
          )}

          <ol className="flex flex-col lg:col-span-5">
            {rest.map((post) => (
              <li key={post.slug} className="border-b border-[rgba(11,31,58,.12)] first:border-t">
                <a href={`/blog/${post.slug}`} className="group flex gap-5 py-6 no-underline">
                  <div className="h-24 w-28 shrink-0 overflow-hidden rounded-md bg-paper md:h-28 md:w-36">
                    {post.image && (
                      <img src={post.image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-col gap-2">
                    <Meta p={post} />
                    <h3 className="font-heading text-[1.15rem] font-bold leading-snug text-ink group-hover:text-copper-deep">{post.title}</h3>
                    <p className="line-clamp-2 text-[14.5px] leading-[1.6] text-steel">{post.excerpt}</p>
                    <span className="flow-link self-start text-[14px]">
                      <span>קראו עוד</span>
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
