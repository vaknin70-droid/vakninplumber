import { Link } from "react-router-dom";
import { Clock, ArrowLeft, Calendar } from "lucide-react";
import { getRecentPosts } from "@/data/blog";

const categoryColors: Record<string, { bg: string; text: string }> = {
  "נזילות מים":    { bg: "#dbeafe", text: "#1d4ed8" },
  "תחזוקה מונעת": { bg: "#dcfce7", text: "#15803d" },
  "דוד שמש":       { bg: "#ffedd5", text: "#9a3412" },
  "חירום":          { bg: "#fee2e2", text: "#b91c1c" },
  "ניקוז":          { bg: "#cffafe", text: "#0e7490" },
};
const getCategoryStyle = (cat: string) =>
  categoryColors[cat] || { bg: "#f1f5f9", text: "#475569" };

const BlogSection = () => {
  const posts = getRecentPosts(3);

  return (
    <section className="bg-[#f8fafc] py-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col gap-12">

        {/* Header */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-2 items-start">
            <h2 className="font-heading font-black text-3xl md:text-[36px] leading-[40px] tracking-[-0.72px] text-[#0f2757]">
              טיפים ועצות אינסטלציה
            </h2>
            <p className="text-[18px] text-[#64748b]">
              מאמרים שימושיים לשמירה על מערכת האינסטלציה בבית.
            </p>
          </div>
          <Link to="/blog" className="flex gap-2 items-center no-underline group shrink-0">
            <div className="w-8 h-8 rounded-full bg-[#1162d4]/10 flex items-center justify-center transition-colors group-hover:bg-[#1162d4]/20">
              <ArrowLeft className="w-4 h-4 text-[#1162d4]" />
            </div>
            <span className="text-sm font-semibold text-[#1162d4]">לכל המאמרים</span>
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => {
            const catStyle = getCategoryStyle(post.category);
            return (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="bg-white border border-[#f1f5f9] rounded-2xl overflow-hidden shadow-sm no-underline transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 flex flex-col group"
              >
                {/* Image */}
                <div className="relative h-[180px] overflow-hidden flex-shrink-0 bg-[#e2e8f0]">
                  {post.image ? (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0f2757]/05 to-[#1162d4]/15" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <span
                    className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-xs font-bold shadow-sm"
                    style={{ backgroundColor: catStyle.bg, color: catStyle.text }}
                  >
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <div className="flex gap-2 items-center text-[#475569] text-xs">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.date}</span>
                    <span>·</span>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime} דק׳</span>
                  </div>
                  <h3 className="font-heading font-bold text-[15px] leading-6 tracking-[-0.32px] text-[#0f2757]">
                    {post.title}
                  </h3>
                  <p className="text-[13px] leading-5 text-[#64748b] line-clamp-2 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex gap-1.5 items-center text-[#1162d4] font-bold text-sm pt-2 border-t border-[#f1f5f9] mt-1">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>קראו עוד</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
