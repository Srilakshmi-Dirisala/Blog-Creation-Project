'use client';
import { Dispatch, SetStateAction } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react'; // nice icon

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: Dispatch<SetStateAction<string>>;
}

export default function SearchBar({ searchTerm, setSearchTerm }: SearchBarProps) {
  const router = useRouter();

  return (
    <div className="mb-8 flex justify-center">
      <div className="flex items-center w-full max-w-2xl">
        {/* Search Input */}
        <input
          type="text"
          placeholder="🔍 Search blogs..."
          className="flex-1 px-5 py-3 border border-gray-300 rounded-l-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent text-gray-700"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Add Blog Button */}
        <button
          onClick={() => router.push('/blog/new')}
          className="flex items-center gap-2 px-5 py-3 bg-blue-600 text-white font-medium rounded-r-full shadow-md hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          New Blog
        </button>
      </div>
    </div>
  );
}
