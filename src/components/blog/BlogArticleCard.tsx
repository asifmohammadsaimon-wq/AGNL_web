import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

interface Props {
  post: BlogPost;
}

export default function BlogArticleCard({ post }: Props) {
  return (
    <article className="group">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[306/163] rounded-xl overflow-hidden mb-4">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <h3 className="text-base md:text-lg text-[#1A3E29] leading-snug mb-3 group-hover:text-[#3D7A36] transition-colors line-clamp-2">
          {post.title}
        </h3>

        <div className="flex flex-wrap items-center gap-2 md:gap-3">
          <div className="flex flex-wrap gap-1.5">
            {post.categories.map((cat) => (
              <span
                key={cat}
                className="text-xs text-[#1A3E29]/70"
              >
                {cat}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1 text-xs text-[#1A3E29]/60">
            <Calendar className="w-3 h-3 shrink-0" />
            <span>{post.date}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
