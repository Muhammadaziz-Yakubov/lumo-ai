import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Calendar, User, ArrowRight, ArrowUpRight, Search, Zap, Sparkles } from 'lucide-react';

export default function BlogPage() {
    const { t } = useTranslation();

    const posts = [
        { id: 1, title: t("blog.post1_title"), category: t("blog.cat1"), date: "MAR 04, 2026", img: "https://images.unsplash.com/photo-1620712943543-bcc4628c9757?auto=format&fit=crop&q=80&w=800" },
        { id: 2, title: t("blog.post2_title"), category: t("blog.cat2"), date: "FEB 28, 2026", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" },
        { id: 3, title: t("blog.post3_title"), category: t("blog.cat3"), date: "FEB 22, 2026", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800" },
        { id: 4, title: t("blog.post4_title"), category: t("blog.cat4"), date: "FEB 15, 2026", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800" },
        { id: 5, title: t("blog.post5_title"), category: t("blog.cat5"), date: "FEB 10, 2026", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" },
        { id: 6, title: t("blog.post6_title"), category: t("blog.cat6"), date: "FEB 05, 2026", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800" }
    ];

    return (
        <section className="pt-32 pb-24 px-6 relative text-gray-100">
            <div className="absolute inset-x-0 top-0 h-[600px] bg-gradient-to-b from-primary-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />
            <div className="max-w-7xl mx-auto space-y-20 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-900/30 text-primary-400 text-sm font-semibold uppercase tracking-wider">
                            {t('blog.tag')}
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                            {t('blog.title1')} <br /> <span className="text-primary-400">{t('blog.title2')}</span>
                        </h1>
                    </div>
                    <div className="relative w-full md:w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-primary-400 transition-colors" />
                        <input
                            type="text"
                            placeholder={t("blog.search")}
                            className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-900 border border-dark-800 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors shadow-sm"
                        />
                    </div>
                </div>

                {/* Featured Post */}
                <Link to="/blog/1" className="group block relative aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden border border-dark-800 hover:border-primary-500/50 transition-colors shadow-2xl">
                    <img src={posts[0].img} alt="Featured" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8 md:bottom-12 md:left-12 md:right-12 space-y-4">
                        <div className="flex items-center gap-4">
                            <span className="px-3 py-1 rounded bg-primary-600 text-xs font-bold uppercase tracking-wider text-white shadow-md">{t('blog.featured')}</span>
                            <span className="text-gray-300 text-xs font-semibold uppercase tracking-wider">{posts[0].date}</span>
                        </div>
                        <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight max-w-4xl">{posts[0].title}</h2>
                        <div className="flex items-center gap-2 text-primary-400 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                            {t('blog.read')} <ArrowRight className="w-4 h-4" />
                        </div>
                    </div>
                </Link>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.slice(1).map((post) => (
                        <Link to={`/blog/${post.id}`} key={post.id} className="group flex flex-col gap-6 p-6 rounded-3xl bg-dark-900 border border-dark-800 hover:border-dark-700 transition-colors">
                            <div className="aspect-[16/10] rounded-2xl overflow-hidden relative bg-dark-950">
                                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
                                <div className="absolute top-4 left-4 px-3 py-1 rounded bg-dark-900/80 backdrop-blur-md border border-dark-700 text-xs font-semibold uppercase tracking-wider text-primary-400">{post.category}</div>
                            </div>
                            <div className="space-y-4 flex-1 flex flex-col justify-between">
                                <div className="space-y-2">
                                    <h3 className="text-xl font-bold text-white leading-snug group-hover:text-primary-400 transition-colors">{post.title}</h3>
                                    <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">{post.date}</p>
                                </div>
                                <div className="flex items-center gap-2 text-gray-400 font-semibold text-sm group-hover:text-primary-400 transition-colors">
                                    {t('blog.analyze')} <ArrowUpRight className="w-4 h-4" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="flex justify-center pt-8">
                    <button className="px-8 py-3.5 rounded-xl border border-dark-700 bg-dark-800 text-white font-semibold text-sm hover:bg-dark-700 transition-colors shadow-lg">
                        {t('blog.load_more')}
                    </button>
                </div>
            </div>
        </section>
    );
}
