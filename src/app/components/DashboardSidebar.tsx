import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface SidebarProps {
  selectedSection: string;
  onSectionChange: (section: string) => void;
}

export function DashboardSidebar({ selectedSection, onSectionChange }: SidebarProps) {
  const sections = [
    { id: '1A', label: 'MNIST (Logistic Regression)' },
    { id: '2A', label: 'Alphabet Dataset' },
    { id: '3A', label: 'CNN + DNN with Augmentation' },
    { id: '3B', label: 'CNN + DNN without Augmentation' },
    { id: '4A', label: 'CIFAR-10' },
    { id: '4B', label: 'CIFAR-100' },
    { id: '5A', label: 'Pretrained Model' },
    { id: '5B', label: 'Unfreeze Models' },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white h-screen flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h2 className="text-xl font-semibold">ML Experiments</h2>
      </div>

      <nav className="flex-1 overflow-y-auto p-4">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => onSectionChange(section.id)}
            className={`w-full text-left px-4 py-3 rounded-lg mb-2 transition-all flex items-center justify-between ${
              selectedSection === section.id
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg'
                : 'hover:bg-gray-800'
            }`}
          >
            <span className="text-sm">{section.label}</span>
            {selectedSection === section.id && <ChevronRight className="w-4 h-4" />}
          </button>
        ))}
      </nav>
    </div>
  );
}
