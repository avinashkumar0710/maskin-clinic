import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogData';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const BlogPage: React.FC = () => {
  useDocumentMeta(
    'Clinic Blog | M A Skin & Hair Superspeciality Clinic',
    'Educational dermatology and trichology articles by Dr. Manoj Agarwala, Raipur.',
  );

  return (
    <div>
      <div className="brand-gradient py-14 px-5 sm:px-8 text-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-medium text-white/80 mb-2">Journal</p>
          <h1 className="font-display text-4xl sm:text-5xl text-white">Clinic Blog</h1>
          <p className="text-sm sm:text-base text-white/85 mt-3">
            Educational articles and clinical insights from Dr. Manoj Agarwala
          </p>
        </div>
      </div>

      <section className="py-14 max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_ARTICLES.map((post) => (
          <article
            key={post.slug}
            className="bg-white border border-purple-100 rounded-2xl p-6 flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#7c7180]">
                <span className="font-medium text-[#df3b78]">{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="font-display text-2xl text-[#221b24] mt-2 mb-3 leading-snug">
                {post.title}
              </h2>
              <p className="text-sm text-[#544b57] leading-relaxed">{post.excerpt}</p>
            </div>
            <Link
              to={`/blog/${post.slug}`}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#8b2c80] hover:underline"
            >
              <span>Read full article</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
};

export const BlogArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = BLOG_ARTICLES.find((a) => a.slug === slug) ?? BLOG_ARTICLES[0];

  useDocumentMeta(`${article.title} | M A Skin & Hair Clinic`, article.excerpt);

  return (
    <div>
      <div className="brand-gradient py-14 px-5 sm:px-8 text-white">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-medium text-white/80 mb-2">
            {article.category} · {article.date} · {article.readTime}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-white leading-tight">
            {article.title}
          </h1>
          <p className="text-sm text-white/85 mt-3">{article.author}</p>
        </div>
      </div>

      <article className="py-14 max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8b2c80] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>Back to all articles</span>
        </Link>

        <div className="bg-white border border-purple-100 rounded-2xl p-6 sm:p-10 space-y-5 text-base text-[#544b57] leading-relaxed">
          {article.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="bg-[#fcf2fa] border border-purple-100 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#221b24]">Have questions for Dr. Agarwala?</p>
            <p className="text-xs text-[#544b57] mt-0.5">
              Schedule an in-clinic evaluation at Geeta Nagar, Raipur.
            </p>
          </div>
          <Link
            to="/appointment"
            className="brand-gradient text-white text-xs font-medium px-5 py-2.5 rounded-lg text-center shrink-0"
          >
            Book consultation
          </Link>
        </div>
      </article>
    </div>
  );
};
