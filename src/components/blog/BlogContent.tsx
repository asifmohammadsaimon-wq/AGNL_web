import BlogFeatured from "@/components/blog/BlogFeatured";
import BlogSearch from "@/components/blog/BlogSearch";
import BlogCategories from "@/components/blog/BlogCategories";
import BlogRecentPosts from "@/components/blog/BlogRecentPosts";
import BlogGrid from "@/components/blog/BlogGrid";
import type { BlogContent } from "@/lib/blog";

interface Props {
  content: BlogContent;
}

export default function BlogContent({ content }: Props) {
  const { featured, search, categories, recentPosts, posts, pagination } =
    content;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
      <BlogFeatured sectionTitle={featured.sectionTitle} featured={featured} />

      <BlogSearch placeholder={search.placeholder} />
      <BlogCategories label={categories.label} items={categories.items} />

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 xl:gap-12">
        <BlogRecentPosts
          title={recentPosts.title}
          items={recentPosts.items}
        />
        <BlogGrid
          posts={posts}
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
        />
      </div>
    </div>
  );
}
