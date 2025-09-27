'use client';

import { Search, Bell, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="foundry-header px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-foundry-text-muted w-4 h-4" />
            <input
              type="text"
              placeholder="Search datasets, workflows, or users..."
              className="foundry-input pl-9 pr-4 py-2 w-96 text-sm"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-foundry-text-muted hover:text-foundry-text">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-foundry-error rounded-full"></span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-7 h-7 bg-black rounded flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium text-foundry-text">Admin User</span>
          </div>
        </div>
      </div>
    </header>
  );
}
