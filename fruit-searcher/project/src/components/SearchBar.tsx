import React, { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { fruits } from '../data/fruits';

interface SearchBarProps {
  onSearch: (query: string) => void;
  searchQuery: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, searchQuery }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchQuery.length > 0) {
      const filteredSuggestions = fruits
        .filter(fruit => 
          fruit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          fruit.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .map(fruit => fruit.name);
      setSuggestions(filteredSuggestions);
      setIsOpen(filteredSuggestions.length > 0);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  }, [searchQuery]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value);
  };

  const handleSuggestionClick = (suggestion: string) => {
    onSearch(suggestion);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleClear = () => {
    onSearch('');
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 p-1 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full">
          <Search className="text-green-600 h-4 w-4" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={handleInputChange}
          placeholder="Search for fruits (e.g., avocado)..."
          className="w-full pl-14 pr-12 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-all duration-200 bg-gradient-to-r from-white to-green-50 shadow-lg hover:shadow-xl focus:shadow-xl"
          onFocus={() => searchQuery.length > 0 && suggestions.length > 0 && setIsOpen(true)}
        />
        {searchQuery && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-red-500 transition-colors rounded-full hover:bg-red-50"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {isOpen && suggestions.length > 0 && (
        <div className="absolute z-10 w-full mt-2 bg-gradient-to-br from-white to-green-50 border border-green-200 rounded-lg shadow-2xl backdrop-blur-sm">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 transition-all duration-200 first:rounded-t-lg last:rounded-b-lg border-b border-green-100 last:border-b-0"
            >
              <div className="flex items-center">
                <div className="p-1 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full mr-3">
                  <Search className="h-3 w-3 text-green-600" />
                </div>
                <span className="text-gray-900">{suggestion}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};