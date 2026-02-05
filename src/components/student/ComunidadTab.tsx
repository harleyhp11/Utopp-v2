import { Users, MessageCircle, Heart, Share2 } from 'lucide-react';
import { mockCommunityPosts } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

export default function ComunidadTab() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-600 px-6 pt-12 pb-8 rounded-b-[2rem] shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <Users className="w-8 h-8 text-white" />
          <h1 className="text-3xl font-bold text-white">Comunidad</h1>
        </div>
        <p className="text-white/90">Conecta con otros estudiantes</p>
      </div>

      {/* Posts Feed */}
      <div className="px-6 py-6 space-y-4">
        {mockCommunityPosts.map((post, index) => (
          <div
            key={post.id}
            className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Author Info */}
            <div className="flex items-center gap-3 mb-4">
              <Avatar className="w-12 h-12 border-2 border-purple-200">
                <AvatarImage src={post.avatar} alt={post.author} />
                <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{post.author}</h3>
                <p className="text-sm text-gray-500">{post.time}</p>
              </div>
            </div>

            {/* Content */}
            <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1">
                  #{tag}
                </Badge>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
              <button className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors">
                <Heart className="w-5 h-5" />
                <span className="text-sm font-medium">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors">
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium">{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-purple-500 transition-colors ml-auto">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
